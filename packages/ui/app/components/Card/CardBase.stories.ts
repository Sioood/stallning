import Component from './Base.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  parameters: {
    docs: {
      description: {
        component: 'Low-level card frame with independent header, body, and footer regions.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'UI/Card/CardBase',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  render: (args) => ({
    components: { UIComponent: Component },
    setup: () => ({ args }),
    template: `
      <UIComponent v-bind="args" class="max-w-sm" :ui="{ body: 'p-4' }">
        <p class="txt-base text-neutral-text">Card body content</p>
      </UIComponent>
    `,
  }),
}
