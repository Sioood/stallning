import { expect, userEvent, waitFor, within } from 'storybook/test'

import { useToast } from '~/composables/useToast'

import Button from './Button.vue'
import Component from './Toast.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    closable: true,
    description: 'Use Gallery for the full toast matrix.',
    title: 'Hello from Playground',
    type: 'info',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Toast',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Toast close trigger is labeled and dismisses the toast. */
export const CloseAction: Story = {
  play: async ({ canvasElement }) => {
    const show = within(canvasElement).getByRole('button', { name: 'Show toast' })
    await userEvent.click(show)

    const close = await waitFor(() => {
      const el = canvasElement.ownerDocument.querySelector<HTMLElement>(
        '[data-scope="toast"][data-part="close-trigger"]',
      )
      if (!el) throw new Error('Toast close trigger not found')
      return el
    })
    await expect(close.getAttribute('aria-label')).toBe('Fermer')
    await userEvent.click(close)
    await waitFor(
      () =>
        expect(
          canvasElement.ownerDocument.querySelector('[data-scope="toast"][data-part="root"]'),
        ).toBeNull(),
      { timeout: 3000 },
    )
  },
  render: (args) => ({
    components: { UIButton: Button, UIComponent: Component },
    setup() {
      const toaster = useToast()
      const show = () => {
        toaster.value?.create({
          closable: Boolean(args.closable),
          description: String(args.description ?? ''),
          title: String(args.title ?? ''),
          type: args.type as 'info' | 'success' | 'warning' | 'error' | 'loading',
        })
      }
      return { show, toaster }
    },
    template: `
      <div class="flex flex-col gap-4 p-4">
        <UIButton type="button" variant="subtle" intent="primary" class="w-fit" @click="show">
          Show toast
        </UIButton>
        <UIComponent v-if="toaster" />
      </div>
    `,
  }),
}

/** Controllable canvas story — tweak payload in Controls, then click Show. */
export const Playground: Story = {
  render: (args) => ({
    components: { UIButton: Button, UIComponent: Component },
    setup() {
      const toaster = useToast()
      const show = () => {
        toaster.value?.create({
          closable: Boolean(args.closable),
          description: String(args.description ?? ''),
          title: String(args.title ?? ''),
          type: args.type as 'info' | 'success' | 'warning' | 'error' | 'loading',
        })
      }
      return { show, toaster }
    },
    template: `
      <div class="flex flex-col gap-4 p-4">
        <UIButton type="button" variant="subtle" intent="primary" class="w-fit" @click="show">
          Show toast
        </UIButton>
        <UIComponent v-if="toaster" />
      </div>
    `,
  }),
}
