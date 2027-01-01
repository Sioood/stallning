import { expect, userEvent } from 'storybook/test'

import SearchInput from './SearchInput.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    debounce: 200,
    label: 'Search',
    placeholder: 'Rechercher…',
  },
  component: SearchInput,
  tags: ['autodocs'],
  title: 'UI/Form/SearchInput',
} satisfies Meta<typeof SearchInput>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** With a label above the control. */
export const Labelled: Story = {
  args: { label: 'Filtrer les traces' },
}

/** `debounce` gates `update:modelValue`; the pending state is exposed while it waits. */
export const NoDebounce: Story = {
  args: { debounce: 0 },
}

export const Clearable: Story = {
  args: { modelValue: 'query' },
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('input[role="searchbox"]')
    const clearButton = canvasElement.querySelector<HTMLButtonElement>(
      'button[aria-label="Effacer la saisie"]',
    )
    if (!input || !clearButton) throw new Error('Search input clear control not found')

    await expect(clearButton).toBeVisible()
    await userEvent.click(clearButton)
    await expect(input).toHaveValue('')
    await expect(input).toHaveFocus()
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('input[role="searchbox"]')
    if (!input) throw new Error('Search input not found')

    await expect(input).toBeDisabled()
    await userEvent.click(input, { pointerEventsCheck: 0 })
    await userEvent.type(input, 'query')
    await expect(input).toHaveValue('')
  },
}

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { SearchInput },
    setup: () => ({ sizes: ['sm', 'md', 'lg'] }),
    template: `
      <div class="flex w-full max-w-sm min-w-0 flex-col gap-4 p-4">
        <div v-for="size in sizes" :key="size" class="flex flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">{{ size }}</span>
          <SearchInput :size="size" :aria-label="'Search (' + size + ')'" placeholder="Rechercher…" />
        </div>
      </div>
    `,
  }),
}
