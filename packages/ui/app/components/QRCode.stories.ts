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
export const Playground: Story = {}
