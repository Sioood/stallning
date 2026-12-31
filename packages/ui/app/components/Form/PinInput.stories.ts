import { expect } from 'storybook/test'

import Component from './PinInput.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    count: 5,
    label: 'Code de vérification',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/PinInput',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input[data-part="input"]')
    await expect(inputs.length).toBe(5)
    for (const input of inputs) {
      await expect(input.getAttribute('aria-label')).toBeTruthy()
    }
  },
}
