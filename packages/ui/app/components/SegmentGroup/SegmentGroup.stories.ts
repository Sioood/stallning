import { expect, userEvent, within } from 'storybook/test'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    defaultValue: 'react',
    intent: 'primary',
    options: [
      { label: 'React', value: 'react' },
      { label: 'Solid', value: 'solid' },
      { label: 'Svelte', value: 'svelte' },
      { label: 'Vue', value: 'vue' },
    ],
    size: 'md',
    variant: 'line',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/SegmentGroup/SegmentGroup',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Clicking an option moves the checked state. */
export const SelectsOnClick: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const react = canvas.getByRole('radio', { name: 'React' })
    const vue = canvas.getByRole('radio', { name: 'Vue' })

    await expect(react).toBeChecked()

    await userEvent.click(vue)
    await expect(vue).toBeChecked()
    await expect(react).not.toBeChecked()
  },
}

/** Arrow keys move selection and skip disabled options. */
export const KeyboardNavigation: Story = {
  args: {
    options: [
      { label: 'React', value: 'react' },
      { label: 'Solid', value: 'solid' },
      { disabled: true, label: 'Svelte', value: 'svelte' },
      { label: 'Vue', value: 'vue' },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const react = canvas.getByRole('radio', { name: 'React' })
    const solid = canvas.getByRole('radio', { name: 'Solid' })
    const svelte = canvas.getByRole('radio', { name: 'Svelte' })
    const vue = canvas.getByRole('radio', { name: 'Vue' })

    await expect(svelte).toBeDisabled()
    react.focus()
    await expect(react).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    await expect(solid).toBeChecked()
    await expect(solid).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(vue).toBeChecked()
    await expect(vue).toHaveFocus()
    await expect(svelte).not.toBeChecked()
  },
}
