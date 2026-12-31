import { expect, userEvent, waitFor } from 'storybook/test'

import Theme from './Theme.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

/**
 * Three-state theme cycle (light → dark → auto) backed by VueUse `useColorMode`, which
 * writes `light` / `dark` onto `<html>`. Wrapped in `<ClientOnly>` — it renders a disabled
 * placeholder during SSR.
 *
 * The icon and label always derive from the real `mode` value, including external class
 * changes written by the Storybook toolbar theme decorator.
 */
const meta = {
  args: { size: 'sm' },
  component: Theme,
  tags: ['autodocs'],
  title: 'UI/Toggle/Theme',
} satisfies Meta<typeof Theme>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button')
    await expect(button).not.toBeNull()
    const initialLabel = button!.getAttribute('aria-label')
    await expect(initialLabel).toBeTruthy()
    await expect(button!.getAttribute('title')).toBe(initialLabel)

    await userEvent.click(button!)
    await waitFor(() => expect(button!.getAttribute('aria-label')).not.toBe(initialLabel))
  },
}

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const buttons = [...canvasElement.querySelectorAll<HTMLButtonElement>('button')]
    await expect(buttons).toHaveLength(3)
    const heights = buttons.map((button) => Math.round(button.getBoundingClientRect().height))
    await expect(heights).toEqual([32, 40, 48])
  },
  render: () => ({
    components: { Theme },
    setup: () => ({ sizes: ['sm', 'md', 'lg'] }),
    template: `
      <div class="flex items-center gap-4 p-4">
        <div v-for="size in sizes" :key="size" class="flex flex-col items-center gap-1.5">
          <Theme :size="size" />
          <span class="txt-mono-caption text-neutral-text-muted">{{ size }}</span>
        </div>
      </div>
    `,
  }),
}
