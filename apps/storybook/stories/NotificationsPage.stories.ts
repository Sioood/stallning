import { expect, userEvent, within } from 'storybook/test'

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
    await userEvent.click(canvas.getByRole('button', { name: 'Non lues 2' }))
    await expect(canvas.getByText('Déploiement terminé', { exact: true })).toBeVisible()
    await expect(canvas.queryByText('Rapport hebdomadaire prêt', { exact: true })).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Marquer « Taux d’erreur élevé » comme lue' }),
    )
    await expect(canvas.getByRole('status').textContent).toBe('Notification marquée comme lue.')
    await expect(canvas.getByRole('button', { name: /^Non lues/ }).textContent?.trim()).toBe(
      'Non lues 1',
    )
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
    await userEvent.click(canvas.getByRole('button', { name: 'Alertes 2' }))
    await expect(canvas.getByText('Taux d’erreur élevé', { exact: true })).toBeVisible()
    await expect(canvas.queryByText('Déploiement terminé', { exact: true })).toBeNull()
    await userEvent.type(canvas.getByRole('searchbox'), 'latence')
    await expect(canvas.getByText('Latence en hausse', { exact: true })).toBeVisible()
    await expect(canvas.queryByText('Taux d’erreur élevé', { exact: true })).toBeNull()
  },
}
export const KeyboardControls: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const unreadFilter = canvas.getByRole('button', { name: 'Non lues 2' })
    const search = canvas.getByRole('searchbox')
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
    await userEvent.tab()
    await expect(unreadFilter).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(unreadFilter).toHaveAttribute('aria-pressed', 'true')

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
