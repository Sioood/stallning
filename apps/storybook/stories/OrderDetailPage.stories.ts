import { expect, userEvent, within } from 'storybook/test'

import OrderDetailPage from './OrderDetailPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: OrderDetailPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Order detail page with deterministic shipment history, line items, payment summary, and explicit loading, empty, and error states.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Order detail',
} satisfies Meta<typeof OrderDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { state: 'ready' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Order #AU-10482' })).toBeVisible()
  },
}
export const Loading: Story = {
  args: { state: 'loading' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Loading your order' })).toBeVisible()
  },
}
export const Empty: Story = {
  args: { state: 'empty' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Order not found' })).toBeVisible()
  },
}
export const Error: Story = {
  args: { state: 'error' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }))
    await expect(canvas.getByRole('heading', { name: 'Order #AU-10482' })).toBeVisible()
  },
}
export const CopyOrderNumber: Story = {
  args: { state: 'ready' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const originalClipboard = navigator.clipboard
    let copiedValue = ''
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (value: string) => {
          copiedValue = value
        },
      },
    })

    try {
      const copyButton = canvas.getByRole('button', { name: 'Copy order number' })
      copyButton.focus()
      await userEvent.keyboard('{Enter}')
      await expect(canvas.getByRole('button', { name: 'Order number copied' })).toBeVisible()
      await expect(copiedValue).toBe('AU-10482')
    } finally {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: originalClipboard,
      })
    }
  },
}
