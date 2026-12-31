import { expect } from 'storybook/test'

import Component from './Base.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const variants = ['default', 'subtle', 'strong', 'inverse'] as const
const intents = ['neutral', 'primary', 'secondary', 'accent'] as const
const sizes = ['sm', 'md', 'lg'] as const

const meta = {
  component: Component,
  parameters: {
    docs: {
      description: {
        component:
          'Low-level card frame with independent header, body, and footer regions. Root stays a semantic-neutral div with no as/state props; compose semantics and states in the slots.',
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
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('[data-slot="card"]')
    await expect(root).not.toBeNull()
    await expect(canvasElement.textContent).toContain('Card body content')
  },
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

/** Frame weights: default, subtle, strong, and inverse surfaces. */
export const Variants: Story = {
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('[data-slot="card"]')
    await expect(cards.length).toBe(variants.length)
    for (const variant of variants) {
      await expect(canvasElement.textContent).toContain(variant)
    }
  },
  render: () => ({
    components: { UIComponent: Component },
    setup: () => ({ variants }),
    template: `
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UIComponent
          v-for="variant in variants"
          :key="variant"
          :variant="variant"
          class="max-w-sm"
        >
          <p class="txt-label">{{ variant }}</p>
        </UIComponent>
      </div>
    `,
  }),
}

/** Intent accents applied to the subtle frame and foreground tokens. */
export const Intents: Story = {
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('[data-slot="card"]')
    await expect(cards.length).toBe(intents.length)
    for (const intent of intents) {
      await expect(canvasElement.textContent).toContain(intent)
    }
  },
  render: () => ({
    components: { UIComponent: Component },
    setup: () => ({ intents }),
    template: `
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UIComponent
          v-for="intent in intents"
          :key="intent"
          :intent="intent"
          variant="subtle"
          class="max-w-sm"
        >
          <p class="txt-label">{{ intent }}</p>
        </UIComponent>
      </div>
    `,
  }),
}

/** Size scale controls body padding and header/footer padding. */
export const Sizes: Story = {
  play: async ({ canvasElement }) => {
    const bodies = [...canvasElement.querySelectorAll<HTMLElement>('.card-body')]
    await expect(bodies.length).toBe(sizes.length)
    await expect(bodies[0]?.classList.contains('px-4')).toBe(true)
    await expect(bodies[1]?.classList.contains('px-5')).toBe(true)
    await expect(bodies[2]?.classList.contains('px-7')).toBe(true)
  },
  render: () => ({
    components: { UIComponent: Component },
    setup: () => ({ sizes }),
    template: `
      <div class="flex flex-col gap-4">
        <UIComponent v-for="size in sizes" :key="size" :size="size" class="max-w-sm">
          <p class="txt-label">{{ size }}</p>
        </UIComponent>
      </div>
    `,
  }),
}

/** Independent header, body, and footer regions share the subtle surface. */
export const Regions: Story = {
  play: async ({ canvasElement }) => {
    const header = canvasElement.querySelector('.card-header')
    const body = canvasElement.querySelector('.card-body')
    const footer = canvasElement.querySelector('.card-footer')
    await expect(header?.textContent).toContain('Panel metadata')
    await expect(footer?.textContent).toContain('Read only')
    for (const region of [header, body, footer]) {
      await expect(region?.classList.contains('bg-neutral-surface-subtle')).toBe(true)
    }
  },
  render: () => ({
    components: { UIComponent: Component },
    template: `
      <UIComponent variant="subtle" class="max-w-sm">
        <template #header>
          <span>Panel metadata</span>
        </template>
        <p class="txt-base text-neutral-text">Card body content</p>
        <template #footer>
          <span>Read only</span>
        </template>
      </UIComponent>
    `,
  }),
}
