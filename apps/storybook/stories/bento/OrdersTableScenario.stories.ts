import { expect, within } from 'storybook/test'

import { bentoShell } from './decorator'
import OrdersTableScenario from './OrdersTableScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: OrdersTableScenario,
  decorators: [
    bentoShell({
      category: 'Data',
      description: 'Table commandes avec badges de statut.',
      title: 'Commandes récentes',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Commandes récentes » : table typée avec badges de statut colorés et en-tête collant.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Commandes récentes',
} satisfies Meta<typeof OrdersTableScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const table = canvas.getByRole('table', { name: 'Dernières commandes — filtre rapide' })

    await expect(table).toBeVisible()
    await expect(within(table).getAllByRole('row')).toHaveLength(5)

    const region = canvas.getByRole('region', { name: 'Dernières commandes — filtre rapide' })
    await expect(region).toHaveAttribute('tabindex', '0')
    region.focus()
    await expect(region).toHaveFocus()
    await expect(within(table).getByText('CMD-1042')).toBeVisible()
    await expect(within(table).getAllByText('Payé')).toHaveLength(2)
    await expect(within(table).getByText('En attente')).toBeVisible()
    await expect(within(table).getByText('Échoué')).toBeVisible()
  },
}
