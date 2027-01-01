import { expect, userEvent, waitFor, within } from 'storybook/test'

import NotificationsPage from './NotificationsPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: NotificationsPage,
  parameters: {
    docs: {
      description: {
        component:
          'Centre de notifications autonome : filtres locaux, recherche et actions de lecture sur des données déterministes.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Notifications',
} satisfies Meta<typeof NotificationsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const FiltersAndMarksRead: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Notifications' })).toBeVisible()
    await expect(canvas.getByText('Taux d’erreur élevé', { exact: true })).toBeVisible()
    await userEvent.click(canvas.getByRole('radio', { name: 'Non lues 2' }))
    await expect(canvas.getByText('Déploiement terminé', { exact: true })).toBeVisible()
    await expect(canvas.queryByText('Rapport hebdomadaire prêt', { exact: true })).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Marquer « Taux d’erreur élevé » comme lue' }),
    )
    await expect(canvas.getByRole('status').textContent).toBe('Notification marquée comme lue.')
    await expect(canvas.getByRole('radio', { name: 'Non lues 1' })).toBeChecked()
    await userEvent.click(canvas.getByRole('button', { name: 'Tout marquer comme lu' }))
    await expect(canvas.getByRole('status').textContent).toBe(
      'Toutes les notifications sont marquées comme lues.',
    )
    await expect(canvas.getByRole('button', { name: 'Tout marquer comme lu' })).toBeDisabled()
  },
}

export const CategoryAndSearch: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const categories = within(
      canvas.getByRole('radiogroup', { name: 'Filtrer les notifications par catégorie' }),
    )
    await userEvent.click(categories.getByRole('radio', { name: 'Alertes 2' }))
    await waitFor(() =>
      expect(canvas.getByText('Taux d’erreur élevé', { exact: true })).toBeVisible(),
    )
    await expect(canvas.queryByText('Déploiement terminé', { exact: true })).toBeNull()
    await userEvent.type(
      canvas.getByRole('searchbox', { name: 'Rechercher une notification' }),
      'latence',
    )
    await expect(canvas.getByText('Latence en hausse', { exact: true })).toBeVisible()
    await expect(canvas.queryByText('Taux d’erreur élevé', { exact: true })).toBeNull()
  },
}
export const KeyboardControls: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const readFilters = within(
      canvas.getByRole('radiogroup', { name: 'Filtrer les notifications par lecture' }),
    )
    const allFilter = readFilters.getByRole('radio', { name: 'Toutes 5' })
    const unreadFilter = readFilters.getByRole('radio', { name: 'Non lues 2' })
    const search = canvas.getByRole('searchbox', { name: 'Rechercher une notification' })
    const markRead = canvas.getByRole('button', {
      name: 'Marquer « Taux d’erreur élevé » comme lue',
    })

    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: /Northstar Studio/ })).toHaveFocus()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Tout marquer comme lu' })).toHaveFocus()
    await userEvent.tab()
    await expect(allFilter).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(unreadFilter).toBeChecked()

    await userEvent.tab()
    await expect(search).toHaveFocus()
    await userEvent.type(search, 'checkout')
    await expect(canvas.getByText('Taux d’erreur élevé', { exact: true })).toBeVisible()
    await userEvent.keyboard('{Control>}a{/Control}{Backspace}')
    await userEvent.tab()
    await expect(markRead).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status').textContent).toBe('Notification marquée comme lue.')
  },
}

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('searchbox', { name: 'Rechercher une notification' }),
      'zzzz',
    )
    await waitFor(() => expect(canvas.getByText('Aucun résultat')).toBeVisible())
  },
}
