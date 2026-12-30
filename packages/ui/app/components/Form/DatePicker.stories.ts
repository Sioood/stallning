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
