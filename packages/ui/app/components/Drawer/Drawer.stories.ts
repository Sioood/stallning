import { expect, userEvent, waitFor } from 'storybook/test'

import Button from '../Button.vue'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    description: 'A panel that slides in from the edge.',
    intent: 'primary',
    title: 'Drawer Title',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Drawer/Drawer',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-part="trigger"]')
    await expect(trigger).not.toBeNull()
    await userEvent.click(trigger!)

    const content = await waitFor(() => {
      const el = canvasElement.ownerDocument.querySelector<HTMLElement>('[data-part="content"]')
      if (!el) throw new Error('Drawer content not found')
      return el
    })
    await expect(content).toBeVisible()

    const closeTrigger = content.querySelector<HTMLElement>('[data-part="close-trigger"]')
    await expect(closeTrigger).not.toBeNull()
    await expect(closeTrigger?.getAttribute('aria-label')).toBeTruthy()
    await expect(closeTrigger?.querySelector('button')).toBeNull()

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus(), { timeout: 3000 })
  },
  render: (args) => ({
    components: { UIButton: Button, UIComponent: Component },
    setup: () => ({ args }),
    template: `
      <UIComponent v-bind="args">
        <template #trigger>
          <UIButton type="button" variant="subtle" :intent="args.intent ?? 'primary'">
            Open drawer
          </UIButton>
        </template>
        <p class="txt-base text-neutral-text">
          Drawer body content. Use Controls to change title, intent, and size.
        </p>
      </UIComponent>
    `,
  }),
}
