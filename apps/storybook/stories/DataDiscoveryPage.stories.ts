import { expect, userEvent, within } from 'storybook/test'

import DataDiscoveryPage from './DataDiscoveryPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: DataDiscoveryPage,
  parameters: {
    docs: {
      description: {
        component:
          'Responsive data-discovery workspace with searchable orders, trace filters, traffic metrics, and a repository browser.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Data Discovery',
} satisfies Meta<typeof DataDiscoveryPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Data discovery' })).toBeVisible()
    const search = canvas.getByRole('searchbox', { name: 'Search orders' })
    search.focus()
    await expect(document.activeElement).toBe(search)
  },
}

export const KeyboardAndTargetSize: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const viewActivity = canvas.getByRole('button', { name: 'View activity' })
    const activityRect = viewActivity.getBoundingClientRect()
    await expect(activityRect.height).toBeGreaterThanOrEqual(24)
    await expect(activityRect.width).toBeGreaterThanOrEqual(24)
    viewActivity.focus()
    await expect(document.activeElement).toBe(viewActivity)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status').textContent).toContain('Repository activity opened')

    const orderId = canvas.getByRole('button', { name: 'OD-2048' })
    await expect(orderId.getBoundingClientRect().height).toBeGreaterThanOrEqual(24)

    const navLink = canvas.getByRole('link', { name: 'Overview' })
    await expect(navLink.getBoundingClientRect().height).toBeGreaterThanOrEqual(24)
  },
}

export const SearchFilterAndBrowse: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const range24h = canvas.getByRole('radio', { name: '24h' })
    const range7d = canvas.getByRole('radio', { name: '7d' })
    await expect(range24h).toBeChecked()
    await userEvent.click(range7d)
    await expect(range7d).toBeChecked()
    await expect(range24h).not.toBeChecked()

    const search = canvas.getByRole('searchbox', { name: 'Search orders' })

    await userEvent.type(search, 'Iris')
    await canvas.findByText('Iris Park')
    await expect(canvas.getByText('Iris Park')).toBeVisible()
    await expect(canvas.queryByText('Maya Chen')).not.toBeInTheDocument()
    await userEvent.clear(search)

    await userEvent.click(canvas.getByRole('radio', { name: 'Processing' }))
    await expect(canvas.getByRole('radio', { name: 'Processing' })).toBeChecked()
    await expect(canvas.getByText('Noah Williams')).toBeVisible()
    await expect(canvas.queryByText('Maya Chen')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByRole('radio', { name: 'All' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Orders page 2' }))
    await expect(canvas.getByText('Iris Park')).toBeVisible()

    await userEvent.click(canvas.getByRole('combobox', { name: 'Filter traces' }))
    const errorsOption = canvasElement.querySelector('[data-part="item"][data-value="Errors"]')
    if (!errorsOption) throw new Error('Errors trace option was not rendered.')
    await userEvent.click(errorsOption)
    await expect(canvas.getByText('POST /v1/checkout/confirm')).toBeVisible()
    await expect(canvas.queryByText('GET /v2/catalog/items')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByText('packages', { exact: true }))
    await expect(canvas.getByText('stallning / packages/')).toBeVisible()
  },
}
