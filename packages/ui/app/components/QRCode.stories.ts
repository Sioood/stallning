import { expect, waitFor } from 'storybook/test'

import Component from './QRCode.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    class: 'size-32',
    modelValue: 'https://stallning.dev',
  },
  component: Component,
  parameters: {
    docs: {
      description: {
        component:
          'Create scannable codes with semantic color intents, flexible presentation sizes, optional overlays, and PNG download support.',
      },
    },
  },
  tags: ['autodocs'],
  title: 'UI/QRCode',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const frame = await waitFor(() => {
      const el = canvasElement.querySelector<SVGElement>('svg[aria-label]')
      if (!el) throw new Error('QR code frame not found')
      return el
    })
    await expect(frame.getAttribute('aria-label')).toBeTruthy()
  },
}

/** Download control renders with a localized label. */
export const Downloadable: Story = {
  args: { downloadable: true },
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button')
    await expect(button).not.toBeNull()
    await expect(button).toHaveAccessibleName('Télécharger le QR code')
  },
}
