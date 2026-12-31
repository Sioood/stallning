import { expect, userEvent, waitFor } from 'storybook/test'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    count: 150,
    pageSize: 10,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Pagination/Pagination',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Keyboard activation moves to the next page from the focused trigger. */
export const KeyboardNavigation: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const next = canvasElement.querySelector<HTMLButtonElement>('[data-part="next-trigger"]')
    await expect(next).not.toBeNull()
    next!.focus()
    await expect(next).toHaveFocus()

    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(canvasElement.querySelector('[data-testid="current-page"]')?.textContent).toBe('2'),
    )
  },
  render: () => ({
    components: { UIComponent: Component },
    setup() {
      const page = ref(1)
      return { page }
    },
    template: `
      <div class="flex flex-col items-center gap-2 p-4">
        <UIComponent v-model:page="page" :count="50" :page-size="10" />
        <p data-testid="current-page" class="txt-caption text-neutral-text-subtle">{{ page }}</p>
      </div>
    `,
  }),
}
