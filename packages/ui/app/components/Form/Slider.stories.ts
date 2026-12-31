import { expect, userEvent, within } from 'storybook/test'

import Component from './Slider/index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    defaultValue: [40],
    label: 'Volume',
    max: 100,
    min: 0,
    step: 10,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/Slider',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Arrow keys, Home, and End move the focused thumb and update the value text. */
export const KeyboardInteraction: Story = {
  play: async ({ canvasElement }) => {
    const thumb = within(canvasElement).getByRole('slider', { name: 'Volume' })

    thumb.focus()
    await expect(thumb).toHaveFocus()
    await expect(thumb).toHaveAttribute('aria-valuenow', '40')

    await userEvent.keyboard('{ArrowRight}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '50')
    await userEvent.keyboard('{End}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '100')
    await userEvent.keyboard('{Home}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '0')
  },
}

/** A disabled slider ignores keyboard input. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const thumb = within(canvasElement).getByRole('slider', { name: 'Volume' })

    await expect(thumb).toHaveAttribute('aria-disabled', 'true')
    thumb.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '40')
  },
}

/** Range mode renders two thumbs and marks; each thumb keeps an accessible name. */
export const RangeWithMarks: Story = {
  args: {
    defaultValue: [20, 80],
    label: 'Price range',
    marks: [0, 50, 100],
  },
  play: async ({ canvasElement }) => {
    const thumbs = within(canvasElement).getAllByRole('slider', { name: 'Price range' })

    await expect(thumbs).toHaveLength(2)
    await expect(thumbs[0]).toHaveAttribute('aria-valuenow', '20')
    await expect(thumbs[1]).toHaveAttribute('aria-valuenow', '80')
  },
}
