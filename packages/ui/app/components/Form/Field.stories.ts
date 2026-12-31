import { FieldInput as ArkFieldInput } from '@ark-ui/vue/field'
import { expect, userEvent, within } from 'storybook/test'
import { computed, ref } from 'vue'

import Checkbox from '~ui/app/components/Form/Checkbox.vue'

import { controlShellCVA, fieldInputCVA } from '~/utils/Components/Form/variants'

import Component from './Field.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    helperText: 'We never share your email.',
    id: 'field-email',
    label: 'Email',
    required: true,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/Field',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — label, required indicator, helper text, and slotted control. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: /Email/ })

    await expect(input).toBeVisible()
    await expect(canvas.getByText('We never share your email.')).toBeVisible()
    const helperText = canvasElement.querySelector('[data-part="helper-text"]')
    await expect(helperText).not.toBeNull()
    await expect(input.getAttribute('aria-describedby') ?? '').toContain(helperText!.id)
    input.focus()
    await userEvent.keyboard('hello@example.com')
    await expect(input).toHaveValue('hello@example.com')
  },
  render: (args) => ({
    components: { ArkFieldInput, UIFormField: Component },
    setup() {
      const value = ref('')
      const shellClass = computed(() =>
        controlShellCVA({
          disabled: args.disabled,
          intent: args.intent,
          invalid: args.invalid,
          size: args.size,
        }),
      )
      const inputClass = computed(() =>
        fieldInputCVA({
          disabled: args.disabled,
          intent: args.intent,
          size: args.size,
        }),
      )
      return { args, inputClass, shellClass, value }
    },
    template: `
      <div class="max-w-sm p-4">
        <UIFormField v-bind="args">
          <div :class="shellClass">
            <ArkFieldInput
              v-model="value"
              :id="args.id"
              :class="inputClass"
              :disabled="args.disabled"
              :readonly="args.readOnly"
              :required="args.required"
              :aria-invalid="args.invalid || undefined"
              autocomplete="email"
              placeholder="you@example.com"
              type="email"
            />
          </div>
        </UIFormField>
      </div>
    `,
  }),
}

/** Invalid state shows the error text in the live region. */
export const Invalid: Story = {
  args: {
    error: 'Enter a valid email address.',
    helperText: 'We never share your email.',
    invalid: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const input = canvas.getByRole('textbox', { name: /Email/ })
    await expect(input).toBeVisible()
    await expect(canvas.getByText('Enter a valid email address.')).toBeVisible()
    await expect(input.getAttribute('aria-invalid')).toBe('true')
    const describedBy = input.getAttribute('aria-describedby') ?? ''
    const helperText = canvasElement.querySelector('[data-part="helper-text"]')
    const errorText = canvasElement.querySelector('[data-part="error-text"]')
    await expect(helperText).not.toBeNull()
    await expect(errorText).not.toBeNull()
    await expect(describedBy).toContain(helperText!.id)
    await expect(describedBy).toContain(errorText!.id)
  },
  render: (args) => ({
    components: { ArkFieldInput, UIFormField: Component },
    setup() {
      const value = ref('')
      const shellClass = computed(() =>
        controlShellCVA({
          disabled: args.disabled,
          intent: args.intent,
          invalid: args.invalid,
          size: args.size,
        }),
      )
      const inputClass = computed(() =>
        fieldInputCVA({
          disabled: args.disabled,
          intent: args.intent,
          size: args.size,
        }),
      )
      return { args, inputClass, shellClass, value }
    },
    template: `
      <div class="max-w-sm p-4">
        <UIFormField v-bind="args">
          <div :class="shellClass">
            <ArkFieldInput
              v-model="value"
              :id="args.id"
              :class="inputClass"
              :aria-invalid="args.invalid || undefined"
              placeholder="you@example.com"
              type="email"
            />
          </div>
        </UIFormField>
      </div>
    `,
  }),
}

/** Fieldset mode renders a legend + helper and accepts a group of DS controls. */
export const Fieldset: Story = {
  args: {
    asFieldset: true,
    helperText: 'Choose how we contact you.',
    id: undefined,
    label: 'Notifications',
    required: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: /Notifications/ })

    await expect(group).toBeVisible()
    await expect(canvas.getByText('Choose how we contact you.')).toBeVisible()
    await expect(canvas.getByRole('checkbox', { name: 'Email' })).toBeVisible()
    await expect(canvas.getByRole('checkbox', { name: 'SMS' })).toBeVisible()
  },
  render: (args) => ({
    components: { UIFormCheckbox: Checkbox, UIFormField: Component },
    setup: () => ({ args }),
    template: `
      <div class="max-w-sm p-4">
        <UIFormField v-bind="args">
          <div class="flex flex-col gap-2">
            <UIFormCheckbox in-group label="Email" value="email" />
            <UIFormCheckbox in-group label="SMS" value="sms" />
          </div>
        </UIFormField>
      </div>
    `,
  }),
}

/** `labelAssociatesControl: false` keeps the heading as plain text without a dangling `for`. */
export const NonLabellingLabel: Story = {
  args: {
    id: undefined,
    label: 'Contact details',
    labelAssociatesControl: false,
    required: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvasElement.querySelector('label')).toBeNull()
    await expect(canvas.getByText('Contact details')).toBeVisible()
    await expect(canvas.getByRole('textbox', { name: 'Contact details' })).toBeVisible()
  },
  render: (args) => ({
    components: { UIFormField: Component },
    setup() {
      const inputClass = computed(() =>
        fieldInputCVA({ intent: args.intent, size: args.size, standalone: true }),
      )
      return { args, inputClass }
    },
    template: `
      <div class="max-w-sm p-4">
        <UIFormField v-bind="args">
          <input :class="inputClass" aria-label="Contact details" placeholder="Jane Doe" />
        </UIFormField>
      </div>
    `,
  }),
}
