import Button from './Button.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    disabled: false,
    icon: 'tabler:scribble',
    intent: 'primary',
    leading: true,
    size: 'md',
    text: 'Button',
    trailing: true,
    variant: 'default',
  },
  component: Button,
  tags: ['autodocs'],
  title: 'UI/Button',
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

export const Primary: Story = {
  args: { intent: 'primary', text: 'Primary' },
}

export const Secondary: Story = {
  args: { intent: 'secondary', text: 'Secondary' },
}

export const Subtle: Story = {
  args: { text: 'Subtle', variant: 'subtle' },
}

export const Disabled: Story = {
  args: { disabled: true, text: 'Disabled' },
}

export const Link: Story = {
  args: { text: 'Link button', to: 'https://example.com' },
}

export const DisabledLink: Story = {
  args: { disabled: true, text: 'Disabled link', to: 'https://example.com' },
}

export const Small: Story = {
  args: { leading: false, size: 'sm', text: 'Small', trailing: false },
}

export const Medium: Story = {
  args: { leading: false, size: 'md', text: 'Medium', trailing: false },
}

export const Large: Story = {
  args: { leading: false, size: 'lg', text: 'Large', trailing: false },
}

export const LongLabel: Story = {
  args: {
    leading: false,
    text: 'Review and confirm the workspace configuration',
    trailing: false,
  },
}

export const IconOnly: Story = {
  args: { leading: true, text: '', trailing: false },
  render: (args) => ({
    components: { Button },
    setup: () => ({ args }),
    template: '<Button v-bind="args" aria-label="Create item" />',
  }),
}

export const InternalLink: Story = {
  args: { leading: false, text: 'Open settings', to: '/settings', trailing: false },
}

export const Loading: Story = {
  args: { leading: true, state: 'loading', text: 'Saving', trailing: false },
}

export const KeyboardFocus: Story = {
  args: { leading: false, text: 'Focus with Tab', trailing: false },
  parameters: {
    docs: { description: { story: 'Use Tab to inspect the keyboard focus indicator.' } },
  },
}
