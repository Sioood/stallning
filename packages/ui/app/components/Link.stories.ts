import Component from './Link.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  parameters: {
    docs: {
      description: {
        component:
          'Inline links keep their natural inline box (WCAG 2.5.8 inline exception). Standalone links used as controls should provide at least a 24×24 target, e.g. with `inline-flex min-h-6 items-center`.',
      },
    },
  },
  tags: ['autodocs'],
  title: 'UI/Link',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  args: {
    intent: 'primary',
    to: '#',
    variant: 'default',
  },
  render: (args) => ({
    components: { UIComponent: Component },
    setup: () => ({ args }),
    template: `<UIComponent v-bind="args" class="inline-flex min-h-6 items-center">Link</UIComponent>`,
  }),
}
