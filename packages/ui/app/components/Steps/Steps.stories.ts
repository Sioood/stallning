import { expect, within } from 'storybook/test'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    items: ['Details', 'Shipping', 'Payment'],
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Steps/Steps',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const items = [...canvasElement.querySelectorAll<HTMLElement>('[data-part="item"]')]
    await expect(items.length).toBeGreaterThan(0)
    for (const item of items) {
      await expect(item.getAttribute('role')).toBe('presentation')
      await expect(item.hasAttribute('aria-current')).toBe(false)
    }

    const triggers = canvas.getAllByRole('tab')
    await expect(triggers.length).toBeGreaterThan(0)
    for (const trigger of triggers) {
      const controls = trigger.getAttribute('aria-controls')
      await expect(controls).toBeTruthy()
      await expect(canvasElement.ownerDocument.getElementById(controls!)).not.toBeNull()
    }
  },
}
