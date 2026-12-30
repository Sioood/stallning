import { expect, userEvent, waitFor, within } from 'storybook/test'

import BillingPage from './BillingPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: BillingPage,
  parameters: {
    docs: {
      description: {
        component:
          'Espace de facturation autonome avec abonnement, moyen de paiement et factures déterministes.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Billing & invoices',
} satisfies Meta<typeof BillingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const InvoiceFilteringAndDownload: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Facturation & factures' })).toBeVisible()
    await expect(canvas.getAllByRole('row')).toHaveLength(5)
    const selectTrigger = canvasElement.querySelector('[data-part="trigger"]')
    if (!selectTrigger) throw new Error('Invoice filter trigger was not rendered.')
    await userEvent.click(selectTrigger)
    const paidOption = canvasElement.querySelector('[data-part="item"][data-value="Payée"]')
    if (!paidOption) throw new Error('Paid invoice option was not rendered.')
    await userEvent.click(paidOption)
    await waitFor(() => expect(canvas.getAllByRole('row')).toHaveLength(4))
    await waitFor(() => expect(canvas.queryByText('INV-2024-006')).toBeNull())
    await userEvent.click(
      canvas.getByRole('button', { name: 'Télécharger la facture INV-2024-005' }),
    )
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'La facture INV-2024-005 est prête au téléchargement.',
    )
  },
}
