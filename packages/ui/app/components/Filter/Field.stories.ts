import { expect, fn, userEvent, within } from 'storybook/test'
import { ref } from 'vue'

import Component from './Field.vue'

import type { Meta, StoryObj } from '@storybook/vue3'
import type { FilterFieldConfig } from '~/utils/Components/Filter/schema'

type FilterItem = Record<string, unknown>

const selectConfig: FilterFieldConfig<FilterItem> = {
  defaultValue: [],
  label: 'Statut',
  props: {
    items: [
      { label: 'Actif', value: 'active' },
      { label: 'Archivé', value: 'archived' },
    ],
    placeholder: 'Tous les statuts',
  },
  type: 'select',
}

const meta = {
  args: {
    config: selectConfig,
    fieldKey: 'status',
    intent: 'primary',
    modelValue: [],
    'onUpdate:modelValue': fn(),
    size: 'md',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Filter/Field',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('combobox', { name: 'Statut' })).toBeVisible()
  },
}

/** Select field opens its listbox and emits the selected values. */
export const SelectField: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('combobox', { name: 'Statut' })

    await userEvent.click(trigger)
    const option = document.body.querySelector<HTMLElement>(
      '[data-part="item"][data-value="active"]',
    )
    if (!option) throw new Error('Select option not found')

    await userEvent.click(option)
    await expect(trigger).toHaveTextContent('Actif')
  },
  render: () => ({
    components: { UIFilterField: Component },
    setup() {
      const model = ref<string[]>([])
      return { model, selectConfig }
    },
    template: `
      <div class="max-w-md p-4">
        <UIFilterField v-model="model" field-key="status" :config="selectConfig" />
      </div>
    `,
  }),
}

/** Switch-style toggle field reflects its boolean model. */
export const ToggleSwitch: Story = {
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('checkbox', { name: 'Premium uniquement' })

    await expect(toggle).not.toBeChecked()
    await userEvent.click(toggle)
    await expect(toggle).toBeChecked()
  },
  render: () => ({
    components: { UIFilterField: Component },
    setup() {
      const model = ref(false)
      const config: FilterFieldConfig<FilterItem> = {
        defaultValue: false,
        label: 'Premium uniquement',
        type: 'toggle',
        variant: 'switch',
      }
      return { config, model }
    },
    template: `
      <div class="max-w-md p-4">
        <UIFilterField v-model="model" field-key="premium" :config="config" />
      </div>
    `,
  }),
}

/** Button toggle field reflects its pressed state. */
export const ToggleButton: Story = {
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Archivés' })

    await expect(button).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(button)
    await expect(button).toHaveAttribute('aria-pressed', 'true')
  },
  render: () => ({
    components: { UIFilterField: Component },
    setup() {
      const model = ref(false)
      const config: FilterFieldConfig<FilterItem> = {
        defaultValue: false,
        label: 'Archivés',
        type: 'toggle',
        variant: 'toggle',
      }
      return { config, model }
    },
    template: `
      <div class="max-w-md p-4">
        <UIFilterField v-model="model" field-key="archived" :config="config" />
      </div>
    `,
  }),
}

/** Multi-select toggle group field reflects its selected values. */
export const ToggleGroupField: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const mobile = canvas.getByRole('radio', { name: 'Mobile' })

    await expect(mobile).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(mobile)
    await expect(mobile).toHaveAttribute('aria-checked', 'true')
  },
  render: () => ({
    components: { UIFilterField: Component },
    setup() {
      const model = ref<string[]>([])
      const config: FilterFieldConfig<FilterItem> = {
        defaultValue: [],
        label: 'Catégories',
        props: {
          options: [
            { title: 'Web', value: 'web' },
            { title: 'Mobile', value: 'mobile' },
            { title: 'Design', value: 'design' },
          ],
        },
        type: 'toggle-group',
      }
      return { config, model }
    },
    template: `
      <div class="max-w-md p-4">
        <UIFilterField v-model="model" field-key="category" :config="config" />
      </div>
    `,
  }),
}
