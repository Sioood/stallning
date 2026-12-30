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

export const Default: Story = {}

export const SearchFilterAndBrowse: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const range24h = canvas.getByRole('button', { name: '24h' })
    const range7d = canvas.getByRole('button', { name: '7d' })
    await expect(range24h).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(range7d)
    await expect(range7d).toHaveAttribute('aria-pressed', 'true')
    await expect(range24h).toHaveAttribute('aria-pressed', 'false')

    const search = canvas.getByRole('searchbox', { name: 'Search orders' })

    await userEvent.type(search, 'Iris')
    await canvas.findByText('Iris Park')
    await expect(canvas.getByText('Iris Park')).toBeVisible()
    await expect(canvas.queryByText('Maya Chen')).not.toBeInTheDocument()
    await userEvent.clear(search)

    await userEvent.click(canvas.getByRole('button', { name: 'Processing' }))
    await expect(canvas.getByText('Noah Williams')).toBeVisible()
    await expect(canvas.queryByText('Maya Chen')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByRole('button', { name: 'All' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Orders page 2' }))
    await expect(canvas.getByText('Iris Park')).toBeVisible()

    await userEvent.selectOptions(canvas.getByRole('combobox', { name: 'Filter traces' }), 'Errors')
    await expect(canvas.getByText('POST /v1/checkout/confirm')).toBeVisible()
    await expect(canvas.queryByText('GET /v2/catalog/items')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByText('packages', { exact: true }))
    await expect(canvas.getByText('stallning / packages/')).toBeVisible()
  },
}
