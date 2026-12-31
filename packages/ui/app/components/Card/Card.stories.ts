import { expect } from 'storybook/test'

import Alert from '../Alert.vue'
import Button from '../Button.vue'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const variants = ['default', 'subtle', 'strong', 'inverse'] as const
const intents = ['neutral', 'primary', 'secondary', 'accent'] as const
const sizes = ['sm', 'md', 'lg'] as const

const meta = {
  args: {
    description: 'Card description for the playground.',
    subtitle: 'vol. 01 / phase 1',
    tag: 'on track',
    title: 'Card Title',
  },
  component: Component,
  parameters: {
    docs: {
      description: {
        component:
          'Editorial signal panels use explicit metadata, strong content hierarchy, and distinct frame weights. Empty, loading, and error states are composed in the default slot rather than through component props.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'UI/Card/Card',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-slot="card"]')).not.toBeNull()
    await expect(canvasElement.textContent).toContain('Card Title')
    await expect(canvasElement.textContent).toContain('Card description for the playground.')
  },
}

/** Intent accents for title, description, metadata, and tag. */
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
          class="max-w-sm"
          :title="intent"
          :description="\`Description for \${intent}\`"
        />
      </div>
    `,
  }),
}

/** Size scale controls typography and spacing. */
export const Sizes: Story = {
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('[data-slot="card"]')
    await expect(cards.length).toBe(sizes.length)
    for (const size of sizes) {
      await expect(canvasElement.textContent).toContain(size)
    }
  },
  render: () => ({
    components: { UIComponent: Component },
    setup: () => ({ sizes }),
    template: `
      <div class="flex flex-col gap-4">
        <UIComponent
          v-for="size in sizes"
          :key="size"
          :size="size"
          class="max-w-sm"
          :title="size"
          :description="\`Description for \${size}\`"
        />
      </div>
    `,
  }),
}

/** Frame weights including the inverse surface. */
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
          :title="variant"
        />
      </div>
    `,
  }),
}

/** Empty state composed in the body slot without extending the Card API. */
export const Empty: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('h3')?.textContent).toContain('No projects yet')
    await expect(canvasElement.querySelector<HTMLButtonElement>('button')?.textContent).toContain(
      'Create project',
    )
  },
  render: () => ({
    components: { UIButton: Button, UIComponent: Component },
    template: `
      <UIComponent
        class="max-w-md"
        title="No projects yet"
        description="Create a project to collect signals and traces."
      >
        <template #header>
          <span>Projects</span>
        </template>
        <UIButton type="button" intent="primary" size="sm" class="self-start">
          Create project
        </UIButton>
      </UIComponent>
    `,
  }),
}

/** Loading state with a status region and reduced-motion-safe skeleton. */
export const Loading: Story = {
  play: async ({ canvasElement }) => {
    const status = canvasElement.querySelector('[role="status"]')
    await expect(status?.textContent).toContain('Loading signals')
    await expect(canvasElement.querySelector('[aria-busy="true"]')).not.toBeNull()
  },
  render: () => ({
    components: { UIComponent: Component },
    template: `
      <UIComponent
        aria-busy="true"
        class="max-w-md"
        title="Loading signals"
        description="Fetching the latest trace summary."
      >
        <template #header>
          <span>Projects</span>
        </template>
        <div aria-hidden="true" class="flex flex-col gap-2">
          <span
            class="block h-2.5 w-full animate-pulse rounded-full bg-neutral-fill-subtle motion-reduce:animate-none"
          />
          <span
            class="block h-2.5 w-2/3 animate-pulse rounded-full bg-neutral-fill-subtle motion-reduce:animate-none"
          />
        </div>
        <span role="status" class="sr-only">Loading signals</span>
      </UIComponent>
    `,
  }),
}

/** Error state composing UIAlert and a retry action in the body slot. */
export const Error: Story = {
  play: async ({ canvasElement }) => {
    const alert = canvasElement.querySelector('[role="alert"]')
    await expect(alert?.textContent).toContain('Request failed')
    await expect(canvasElement.querySelector<HTMLButtonElement>('button')?.textContent).toContain(
      'Retry',
    )
  },
  render: () => ({
    components: { UIAlert: Alert, UIButton: Button, UIComponent: Component },
    template: `
      <UIComponent
        class="max-w-md"
        title="Signals unavailable"
        description="The latest trace could not be loaded."
      >
        <template #header>
          <span>Projects</span>
        </template>
        <UIAlert
          intent="error"
          title="Request failed"
          description="Retry in a moment or contact support."
        />
        <UIButton type="button" intent="neutral" variant="subtle" size="sm" class="self-start">
          Retry
        </UIButton>
      </UIComponent>
    `,
  }),
}
