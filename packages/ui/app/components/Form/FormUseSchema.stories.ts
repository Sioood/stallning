import { expect, userEvent, waitFor, within } from 'storybook/test'
import { h, ref } from 'vue'
import { z } from 'zod'

import UIButton from '~ui/app/components/Button.vue'
import { useSchemaForm } from '~ui/app/composables/useSchemaForm'
import { formatFieldErrors } from '~ui/app/utils/form-field-errors'

import UIFormInput from './Input.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  tags: ['autodocs'],
  title: 'UI/Form/FormUseSchema',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

type FieldSlotProps = {
  field: { name: string; handleChange: (value: string) => void; handleBlur: () => void }
  state: { value: string; meta: { errors: unknown[] } }
}

/**
 * Minimal `useSchemaForm` demo: one TanStack field bound to `UIFormInput` (Ark Field),
 * validating on change/blur and showing the field error through the Field error text.
 */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: /Name/ })
    await expect(input).toBeVisible()

    await userEvent.type(input, 'a')
    await waitFor(() => {
      expect(input.getAttribute('aria-invalid')).toBe('true')
    })
    const describedBy = input.getAttribute('aria-describedby') ?? ''
    const errorText = canvasElement.querySelector('[data-part="error-text"]')
    await expect(errorText).not.toBeNull()
    await expect(describedBy).toContain(errorText!.id)

    await userEvent.type(input, 'b')
    await waitFor(() => {
      expect(input.getAttribute('aria-invalid')).not.toBe('true')
    })

    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await waitFor(() => {
      expect(canvas.getByTestId('schema-submitted').textContent).toContain('ab')
    })
  },
  render: () => ({
    setup() {
      const schema = z.object({
        name: z.string().trim().min(2),
      })
      const defaultValues = { name: '' }
      const submitted = ref('')

      const { form } = useSchemaForm({
        defaultValues,
        onSubmit: ({ value }) => {
          submitted.value = JSON.stringify(value)
        },
        schema,
        validateSchemaOn: ['change', 'blur'],
      })

      const canSubmit = form.useStore((s) => s.canSubmit)
      const isSubmitting = form.useStore((s) => s.isSubmitting)

      return () =>
        h('div', { class: 'flex max-w-sm flex-col gap-4 p-4' }, [
          h(
            'form',
            {
              class: 'flex flex-col gap-4',
              novalidate: true,
              onSubmit: (event: Event) => {
                event.preventDefault()
                void form.handleSubmit()
              },
            },
            [
              h(
                form.Field,
                { name: 'name' },
                {
                  default: ({ field, state }: FieldSlotProps) =>
                    h(UIFormInput, {
                      error: formatFieldErrors(state.meta.errors),
                      invalid: state.meta.errors.length > 0,
                      label: 'Name',
                      modelValue: state.value,
                      name: field.name,
                      onBlur: () => field.handleBlur(),
                      'onUpdate:modelValue': (value: string) => field.handleChange(value),
                      placeholder: 'Jane',
                      required: true,
                    }),
                },
              ),
              h(UIButton, {
                disabled: !canSubmit.value || isSubmitting.value,
                intent: 'primary',
                text: 'Submit',
                type: 'submit',
                variant: 'subtle',
              }),
            ],
          ),
          submitted.value
            ? h(
                'p',
                {
                  class: 'txt-caption text-neutral-text-subtle',
                  'data-testid': 'schema-submitted',
                },
                `Submitted: ${submitted.value}`,
              )
            : null,
        ])
    },
  }),
}
