import Divider from './Divider.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    intent: 'primary',
    orientation: 'horizontal',
    size: 'md',
  },
  component: Divider,
  tags: ['autodocs'],
  title: 'UI/Divider',
} satisfies Meta<typeof Divider>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  render: (args) => ({
    components: { UIComponent: Divider },
    setup: () => ({ args }),
    template: `
      <div class="flex h-24 w-full max-w-md items-center p-4">
        <UIComponent v-bind="args" />
      </div>
    `,
  }),
}

const intents = ['neutral', 'primary', 'secondary', 'accent'] as const
const sizes = ['sm', 'md', 'lg'] as const

/** Every semantic intent and thickness, shown on the default surface. */
export const IntentsAndSizes: Story = {
  render: () => ({
    components: { UIComponent: Divider },
    setup: () => ({ intents, sizes }),
    template: `
      <div class="flex w-full max-w-xl flex-col gap-6 p-6">
        <section v-for="intent in intents" :key="intent" class="flex min-w-0 flex-col gap-3">
          <h3 class="text-sm font-medium capitalize text-neutral-text">{{ intent }}</h3>
          <div class="flex flex-col gap-4">
            <div v-for="size in sizes" :key="size" class="flex min-w-0 items-center gap-3">
              <span class="w-8 shrink-0 text-xs uppercase text-neutral-text-subtle">{{ size }}</span>
              <div class="flex min-w-0 flex-1">
                <UIComponent :intent="intent" :size="size" />
              </div>
            </div>
          </div>
        </section>
      </div>
    `,
  }),
}

/** Horizontal and vertical separators in content layouts. */
export const Orientations: Story = {
  render: () => ({
    components: { UIComponent: Divider },
    template: `
      <div class="flex w-full max-w-xl flex-col gap-6 p-6">
        <section class="flex min-w-0 flex-col gap-3">
          <h3 class="text-sm font-medium text-neutral-text">Horizontal</h3>
          <div class="flex flex-col gap-4">
            <span class="text-sm text-neutral-text-subtle">Content above</span>
            <UIComponent intent="neutral" />
            <span class="text-sm text-neutral-text-subtle">Content below</span>
          </div>
        </section>
        <section class="flex h-24 min-w-0 items-center gap-4">
          <span class="min-w-0 text-sm text-neutral-text-subtle">Leading content</span>
          <UIComponent orientation="vertical" intent="neutral" />
          <span class="min-w-0 text-sm text-neutral-text-subtle">Trailing content</span>
        </section>
      </div>
    `,
  }),
}
