import { expect, userEvent, waitFor, within } from 'storybook/test'

import Button from './Button.vue'
import Component from './Popover.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    content: 'Popover content. Use Controls to tweak placement and intent.',
    description: 'Short supporting description.',
    intent: 'neutral',
    title: 'Popover',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Popover',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Close trigger is labeled, closes the popover, and returns focus to the opener. */
export const CloseAction: Story = {
  args: { showCloseTrigger: true },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Open popover' })
    await userEvent.click(trigger)

    const close = await waitFor(() => {
      const el = canvasElement.ownerDocument.querySelector<HTMLElement>(
        '[data-scope="popover"][data-part="close-trigger"]',
      )
      if (!el) throw new Error('Popover close trigger not found')
      return el
    })
    await expect(close.getAttribute('aria-label')).toBeTruthy()
    await userEvent.click(close)
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'))

    await userEvent.click(trigger)
    await waitFor(() => {
      const el = canvasElement.ownerDocument.querySelector(
        '[data-scope="popover"][data-part="close-trigger"]',
      )
      if (!el) throw new Error('Popover close trigger not found')
      return el
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
  render: (args) => ({
    components: { UIButton: Button, UIComponent: Component },
    setup: () => ({ args }),
    template: `
      <div class="flex min-h-40 items-center justify-center p-4 sm:p-8">
        <UIComponent v-bind="args">
          <template #trigger>
            <UIButton type="button" variant="subtle" intent="neutral">
              Open popover
            </UIButton>
          </template>
        </UIComponent>
      </div>
    `,
  }),
}

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  render: (args) => ({
    components: { UIButton: Button, UIComponent: Component },
    setup: () => ({ args }),
    template: `
      <div class="flex min-h-40 items-center justify-center p-4 sm:p-8">
        <UIComponent v-bind="args">
          <template #trigger>
            <UIButton type="button" variant="subtle" intent="neutral">
              Open popover
            </UIButton>
          </template>
        </UIComponent>
      </div>
    `,
  }),
}
