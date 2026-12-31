import { expect } from 'storybook/test'

import Circular from './Circular.vue'
import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    label: 'Loading',
    modelValue: 65,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Progress/Progress',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const bar = canvasElement.querySelector<HTMLElement>('[role="progressbar"]')
    await expect(bar).not.toBeNull()
    const labelledBy = bar!.getAttribute('aria-labelledby')
    await expect(labelledBy).toBeTruthy()
    const label = canvasElement.querySelector<HTMLElement>(`#${CSS.escape(labelledBy!)}`)
    await expect(label?.textContent?.trim()).toBe('Loading')
  },
}

/** Circular progress variant with the same label/aria-labelledby wiring. */
export const CircularProgress: Story = {
  args: { label: 'Chargement', modelValue: 65 },
  play: async ({ canvasElement }) => {
    const bar = canvasElement.querySelector<HTMLElement>('[role="progressbar"]')
    await expect(bar).not.toBeNull()
    const labelledBy = bar!.getAttribute('aria-labelledby')
    await expect(labelledBy).toBeTruthy()
    const label = canvasElement.querySelector<HTMLElement>(`#${CSS.escape(labelledBy!)}`)
    await expect(label?.textContent?.trim()).toBe('Chargement')
  },
  render: (args) => ({
    components: { UICircular: Circular },
    setup: () => ({ args }),
    template: `
      <div class="flex items-center justify-center p-4">
        <UICircular v-bind="args" />
      </div>
    `,
  }),
}
