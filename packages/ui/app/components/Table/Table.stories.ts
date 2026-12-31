import { expect } from 'storybook/test'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const sampleData = [
  {
    amount: 594,
    email: 'james.anderson@example.com',
    id: '4600',
    status: 'paid',
  },
  {
    amount: 276,
    email: 'mia.white@example.com',
    id: '4599',
    status: 'failed',
  },
  {
    amount: 315,
    email: 'william.brown@example.com',
    id: '4598',
    status: 'refunded',
  },
  {
    amount: 529,
    email: 'emma.davis@example.com',
    id: '4597',
    status: 'paid',
  },
  {
    amount: 639,
    email: 'ethan.harris@example.com',
    id: '4596',
    status: 'paid',
  },
]

const manyRows = Array.from({ length: 12 }, (_, index) => ({
  ...sampleData[index % sampleData.length]!,
  id: String(4600 - index),
}))

const meta = {
  args: {
    data: sampleData,
    empty: 'No data',
    loading: false,
    sticky: 'header',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Table/Table',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Empty state with the default localized empty text. */
export const Empty: Story = {
  args: { data: [], empty: undefined },
  play: async ({ canvasElement }) => {
    const status = canvasElement.querySelector('[role="status"]')
    await expect(status).not.toBeNull()
    await expect(status?.textContent?.trim()).toBeTruthy()
  },
}

/** Loading state rendered through the loading status region. */
export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[role="status"]')).not.toBeNull()
  },
}

/** Overflowing table exposes a keyboard-focusable, named scroll region. */
export const Scrollable: Story = {
  args: { class: 'max-h-32', data: manyRows },
  play: async ({ canvasElement }) => {
    const region = canvasElement.querySelector<HTMLElement>('[role="region"]')
    await expect(region).not.toBeNull()
    await expect(region?.tabIndex).toBe(0)
    await expect(region?.getAttribute('aria-label')).toBeTruthy()
  },
}
