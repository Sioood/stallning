import { expect, userEvent, within } from 'storybook/test'

import DataDiscoveryPage from './DataDiscoveryPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: DataDiscoveryPage,
  parameters: {
    docs: {
      description: {
        component:
          'Espace d’exploration de données responsive avec commandes recherchables, filtres de traces, indicateurs de trafic et explorateur de dépôt.',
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
    await expect(canvas.getByRole('heading', { name: 'Exploration des données' })).toBeVisible()
    const search = canvas.getByRole('searchbox', { name: 'Rechercher des commandes' })
    search.focus()
    await expect(document.activeElement).toBe(search)
  },
}

export const KeyboardAndTargetSize: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const viewActivity = canvas.getByRole('button', { name: 'Voir l’activité' })
    const activityRect = viewActivity.getBoundingClientRect()
    await expect(activityRect.height).toBeGreaterThanOrEqual(24)
    await expect(activityRect.width).toBeGreaterThanOrEqual(24)
    viewActivity.focus()
    await expect(document.activeElement).toBe(viewActivity)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status').textContent).toContain(
      'L’activité du dépôt est ouverte.',
    )

    const orderId = canvas.getByRole('button', { name: 'OD-2048' })
    await expect(orderId.getBoundingClientRect().height).toBeGreaterThanOrEqual(24)

    const navLink = canvas.queryByRole('link', { name: 'Vue d’ensemble' })
    if (navLink) {
      await expect(navLink.getBoundingClientRect().height).toBeGreaterThanOrEqual(24)
    }
  },
}

export const SearchFilterAndBrowse: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const range24h = canvas.getByRole('radio', { name: '24 h' })
    const range7d = canvas.getByRole('radio', { name: '7 jours' })
    await expect(range24h).toBeChecked()
    await userEvent.click(range7d)
    await expect(range7d).toBeChecked()
    await expect(range24h).not.toBeChecked()

    const search = canvas.getByRole('searchbox', { name: 'Rechercher des commandes' })

    await userEvent.type(search, 'Iris')
    await canvas.findByText('Iris Park')
    await expect(canvas.getByText('Iris Park')).toBeVisible()
    await expect(canvas.queryByText('Maya Chen')).not.toBeInTheDocument()
    await userEvent.clear(search)

    await userEvent.click(canvas.getByRole('radio', { name: 'En cours' }))
    await expect(canvas.getByRole('radio', { name: 'En cours' })).toBeChecked()
    await expect(canvas.getByText('Noah Williams')).toBeVisible()
    await expect(canvas.queryByText('Maya Chen')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByRole('radio', { name: 'Toutes' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Page 2 des commandes' }))
    await expect(canvas.getByText('Iris Park')).toBeVisible()

    await userEvent.click(canvas.getByRole('combobox', { name: 'Filtrer les traces' }))
    const errorsOption = canvasElement.querySelector('[data-part="item"][data-value="Errors"]')
    if (!errorsOption) throw new Error('Option de trace « Errors » non rendue.')
    await userEvent.click(errorsOption)
    await expect(canvas.getByText('POST /v1/checkout/confirm')).toBeVisible()
    await expect(canvas.queryByText('GET /v2/catalog/items')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByText('packages', { exact: true }))
    await expect(canvas.getByText('stallning / packages/')).toBeVisible()
  },
}

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const search = canvas.getByRole('searchbox', { name: 'Rechercher des commandes' })
    await userEvent.type(search, 'zzzz')
    await expect(
      await canvas.findByText('Aucune commande ne correspond à votre recherche.'),
    ).toBeVisible()
  },
}
