import { parseDate } from '@internationalized/date'
import { expect, userEvent, waitFor } from 'storybook/test'

import Component from './DatePicker/index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/DatePicker',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Disabled trailing trigger stays joined and keeps its outer border. */
export const DisabledTrailing: Story = {
  args: {
    disabled: true,
    label: 'Disabled date',
    triggerPlacement: 'trailing',
  },
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-part="trigger"]')
    if (!trigger) throw new Error('Date picker trigger not found')

    await expect(trigger).toBeDisabled()
    await expect(trigger.classList.contains('join-item')).toBe(true)
    const style = getComputedStyle(trigger)
    expect(style.borderRightWidth).toBe('1px')
    expect(style.borderLeftWidth).toBe('1px')
    expect(style.marginLeft).toBe('-1px')
  },
}

/** Inline calendar keeps its grid inside the content box and keeps keyboard selection. */
export const InlineCalendar: Story = {
  args: {
    defaultValue: [parseDate('2025-05-15')],
    inline: true,
    label: 'Inline date',
    showTrigger: false,
  },
  play: async ({ canvasElement }) => {
    const table = canvasElement.querySelector<HTMLTableElement>('table')
    if (!table) throw new Error('Date picker table not found')
    const content = table.closest<HTMLElement>('[data-part="content"]')
    if (!content) throw new Error('Date picker content not found')

    expect(table.getBoundingClientRect().right).toBeLessThanOrEqual(
      content.getBoundingClientRect().right + 1,
    )

    const selectedDate = await waitFor(() => {
      const element = canvasElement.querySelector<HTMLElement>(
        '[data-part="table-cell-trigger"][data-selected]',
      )
      if (!element) throw new Error('Selected date cell not found')
      return element
    })
    selectedDate.focus()
    await userEvent.keyboard('{ArrowRight}{Enter}')

    await waitFor(() => {
      const selected = canvasElement.querySelector<HTMLElement>(
        '[data-part="table-cell-trigger"][data-selected]',
      )
      expect(selected?.textContent?.trim()).toBe('16')
    })
  },
}

/** Calendar variants at narrow and wide container widths. */
export const CalendarLayouts: Story = {
  play: async ({ canvasElement }) => {
    const tables = Array.from(canvasElement.querySelectorAll<HTMLTableElement>('table')).filter(
      (table) => !table.closest('[hidden]') && table.getBoundingClientRect().width > 0,
    )
    expect(tables).toHaveLength(5)

    for (const table of tables) {
      const content = table.closest<HTMLElement>('[data-part="content"]')
      if (!content) throw new Error('Date picker content not found')
      expect(table.getBoundingClientRect().right).toBeLessThanOrEqual(
        content.getBoundingClientRect().right + 1,
      )
    }
  },
  render: () => ({
    components: { UIComponent: Component },
    setup: () => ({ defaultValue: [parseDate('2025-05-15')] }),
    template: `
      <div class="flex min-w-0 flex-col gap-8 p-4 sm:p-6">
        <section class="flex min-w-0 max-w-xs flex-col gap-3">
          <h3 class="txt-h5 text-neutral-text">Single month</h3>
          <UIComponent
            inline
            :show-trigger="false"
            label="Inline date"
            :default-value="defaultValue"
          />
        </section>
        <section class="flex min-w-0 max-w-xs flex-col gap-3">
          <h3 class="txt-h5 text-neutral-text">Month and year select</h3>
          <UIComponent
            inline
            :show-trigger="false"
            :show-month-year-select="true"
            label="Month and year"
            :default-value="defaultValue"
          />
        </section>
        <section class="flex min-w-0 max-w-xs flex-col gap-3">
          <h3 class="txt-h5 text-neutral-text">Week numbers</h3>
          <UIComponent
            inline
            :show-trigger="false"
            :show-week-numbers="true"
            label="Week numbers"
            :default-value="defaultValue"
          />
        </section>
        <section class="flex min-w-0 max-w-xl flex-col gap-3">
          <h3 class="txt-h5 text-neutral-text">Two months</h3>
          <UIComponent
            inline
            :show-trigger="false"
            :num-of-months="2"
            label="Two months"
            :default-value="defaultValue"
          />
        </section>
      </div>
    `,
  }),
}

/** Validates keyboard selection and clear behavior. */
export const KeyboardSelectionAndClear: Story = {
  args: {
    defaultValue: [parseDate('2025-05-01')],
    label: 'Keyboard date',
  },
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('[data-part="input"]')
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-part="trigger"]')
    if (!input || !trigger) throw new Error('Date picker controls not found')

    const initialValue = input.value
    await userEvent.click(trigger)

    const selectedDate = await waitFor(() => {
      const element = canvasElement.ownerDocument.querySelector<HTMLElement>(
        '[data-part="table-cell-trigger"][data-selected]',
      )
      if (!element) throw new Error('Selected date cell not found')
      return element
    })
    selectedDate.focus()

    await userEvent.keyboard('{ArrowRight}{Enter}')
    await expect(input).not.toHaveValue(initialValue)

    await userEvent.keyboard('{Escape}')
    const clearTrigger = canvasElement.querySelector<HTMLButtonElement>(
      '[data-part="clear-trigger"]',
    )
    if (!clearTrigger) throw new Error('Date picker clear control not found')

    await expect(clearTrigger).toBeVisible()
    await userEvent.click(clearTrigger)
    await expect(input).toHaveValue('')
  },
}
