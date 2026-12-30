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
export const Playground: Story = {}
