import { expect, userEvent, waitFor } from 'storybook/test'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    defaultExpandedValue: ['src'],
    intent: 'primary',
    items: [
      {
        children: [
          { id: 'src/app.vue', label: 'app.vue' },
          { id: 'src/main.ts', label: 'main.ts' },
        ],
        id: 'src',
        label: 'src',
      },
      { id: 'package.json', label: 'package.json' },
      { id: 'readme.md', label: 'README.md' },
    ],
    label: 'Project files',
    mode: 'normal',
    size: 'md',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/TreeView/TreeView',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Keyboard navigation expands and collapses branches with ArrowRight/ArrowLeft. */
export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const branch = canvasElement.querySelector<HTMLElement>('[data-part="branch-control"]')
    await expect(branch).not.toBeNull()
    branch!.focus()
    await expect(branch).toHaveFocus()

    const branchNode = canvasElement.querySelector('[data-part="branch"]')
    await expect(branchNode).toHaveAttribute('aria-expanded', 'true')

    await userEvent.keyboard('{ArrowLeft}')
    await waitFor(() => expect(branchNode).toHaveAttribute('aria-expanded', 'false'))

    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(branchNode).toHaveAttribute('aria-expanded', 'true'))
  },
}
