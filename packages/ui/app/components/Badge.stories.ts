import { h } from 'vue'

import Badge from './Badge.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    intent: 'primary',
    label: 'Badge',
  },
  component: Badge,
  tags: ['autodocs'],
  title: 'UI/Badge',
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

export const Neutral: Story = {
  args: { intent: 'neutral', label: 'Neutral' },
}

export const Accent: Story = {
  args: { intent: 'accent', label: 'Accent' },
}
export const Subtle: Story = {
  args: { intent: 'success', label: 'Synced', variant: 'subtle' },
}

const intents = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
  'purple',
  'pink',
  'gray',
] as const

export const DefaultIntents: Story = {
  render: () =>
    h(
      'div',
      { class: 'flex flex-wrap items-center gap-2' },
      intents.map((intent) => h(Badge, { intent, label: intent })),
    ),
}

export const SubtleIntents: Story = {
  render: () =>
    h(
      'div',
      { class: 'flex flex-wrap items-center gap-2' },
      intents.map((intent) => h(Badge, { intent, label: intent, variant: 'subtle' })),
    ),
}
