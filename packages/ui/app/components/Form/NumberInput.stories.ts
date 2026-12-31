import { expect, userEvent, within } from 'storybook/test'

import Component from './NumberInput.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    label: 'Quantity',
    placeholder: '0',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/NumberInput',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** ArrowUp/ArrowDown step through the Ark number input with the configured step. */
export const KeyboardInteraction: Story = {
  args: {
    defaultValue: '10',
    max: 100,
    min: 0,
    step: 5,
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('spinbutton', { name: 'Quantity' })

    input.focus()
    await expect(input).toHaveFocus()
    await expect(input).toHaveValue('10')

    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('15')
    await userEvent.keyboard('{ArrowDown}')
    await expect(input).toHaveValue('10')
  },
}

/** Invalid state surfaces the error message and disables stepping when disabled. */
export const Invalid: Story = {
  args: {
    error: 'Quantity must be positive',
    invalid: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('spinbutton', { name: 'Quantity' })).toBeVisible()
    await expect(canvas.getByText('Quantity must be positive')).toBeVisible()
  },
}

export const Disabled: Story = {
  args: {
    defaultValue: '10',
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('spinbutton', { name: 'Quantity' })

    await expect(input).toBeDisabled()
    input.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('10')
  },
}
