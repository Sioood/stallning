import { expect, userEvent, within } from 'storybook/test'
import { ref } from 'vue'

import Component from './Combobox/index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const frameworks = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Solid', value: 'solid' },
]

const meta = {
  args: {
    items: frameworks,
    label: 'Framework',
    placeholder: 'Select a framework',
    portalled: false,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/Combobox',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** ArrowDown opens closed content, moves the highlight, and Enter selects the option. */
export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox')
    await expect(input).toHaveAttribute('aria-expanded', 'false')

    input.focus()
    await userEvent.keyboard('{ArrowDown}')

    await expect(input).toHaveAttribute('aria-expanded', 'true')
    const options = canvas.getAllByRole('option')
    await expect(input).toHaveAttribute('aria-activedescendant', options[0]!.id)

    await userEvent.keyboard('{ArrowDown}')
    await expect(input).toHaveAttribute('aria-activedescendant', options[1]!.id)

    await userEvent.keyboard('{Enter}')
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await expect(input).toHaveValue('Vue')
  },
  render: () => ({
    components: { Component },
    setup() {
      const value = ref<string[]>([])
      return { frameworks, value }
    },
    template:
      '<Component v-model="value" :items="frameworks" label="Framework" placeholder="Select a framework" :portalled="false" />',
  }),
}
