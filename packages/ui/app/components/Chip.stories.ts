import { expect, fn, userEvent, within } from 'storybook/test'
import { h } from 'vue'

import Chip from './Chip.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    intent: 'neutral',
    label: 'Chip',
  },
  component: Chip,
  tags: ['autodocs'],
  title: 'UI/Chip',
} satisfies Meta<typeof Chip>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

export const Primary: Story = {
  args: { intent: 'primary', label: 'Primary' },
}

/** Real component examples with contrasting intents, sizes, and interaction. */
export const Showcase: Story = {
  render: () => ({
    components: { Chip },
    setup() {
      return () =>
        h('div', { class: 'grid w-full max-w-xl gap-6 p-4 sm:p-8' }, [
          h('section', { class: 'grid gap-3' }, [
            h('h2', { class: 'text-sm font-semibold text-neutral-text' }, 'Intents'),
            h(
              'div',
              { class: 'flex flex-wrap gap-2' },
              (
                [
                  'neutral',
                  'primary',
                  'secondary',
                  'accent',
                  'info',
                  'success',
                  'warning',
                  'error',
                  'red',
                  'orange',
                  'yellow',
                  'green',
                  'blue',
                  'purple',
                  'pink',
                  'gray',
                ] as const
              ).map((intent) => h(Chip, { intent, key: intent, label: intent })),
            ),
          ]),
          h('section', { class: 'grid gap-3' }, [
            h('h2', { class: 'text-sm font-semibold text-neutral-text' }, 'Sizes'),
            h(
              'div',
              { class: 'flex flex-wrap items-center gap-2' },
              (['sm', 'md', 'lg'] as const).map((size) =>
                h(Chip, { intent: 'primary', key: size, label: `Size ${size}`, size }),
              ),
            ),
          ]),
        ])
    },
  }),
}

export const DismissAction: Story = {
  args: {
    label: 'Dismiss me',
    onClick: fn(),
    onIconAction: true,
  },
  play: async ({ args, canvasElement }) => {
    const action = within(canvasElement).getByRole('button', { name: 'Action pour Dismiss me' })
    await userEvent.tab()
    await expect(action).toHaveFocus()
    await userEvent.click(action)
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}
