import { expect, userEvent, waitFor, within } from 'storybook/test'

import AccountAccessPage from './AccountAccessPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: AccountAccessPage,
  parameters: {
    docs: {
      description: {
        component:
          'Page responsive de compte et de gestion des accès : profil, vérification, suppression, invitations, annuaire et rôles. Fixtures locales et déterministes.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Account & access',
} satisfies Meta<typeof AccountAccessPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AccountAndAccessFlows: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Compte & accès' })).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'Profil utilisateur' })).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'Annuaire de l’équipe' })).toBeVisible()

    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Code de vérification à 6 chiffres' }),
      '123456',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Vérifier le code' }))
    await expect(canvas.getByText('Code vérifié. Votre compte est sécurisé.')).toBeVisible()

    await userEvent.type(
      canvas.getByRole('textbox', { name: 'E-mail de l’invité' }),
      'lea@example.fr',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Envoyer l’invitation' }))
    await expect(canvas.getByText('Invitation prête pour lea@example.fr.')).toBeVisible()

    await userEvent.click(canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' }))
    await userEvent.click(within(document.body).getByRole('option', { name: 'Lecteur' }))
    await expect(
      canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' }),
    ).toHaveTextContent('Lecteur')

    const deleteTrigger = canvas.getByRole('button', { name: 'Supprimer le compte' })
    await userEvent.click(deleteTrigger)
    const body = within(document.body)
    const confirmDialog = await body.findByRole('alertdialog', {
      name: 'Confirmer la suppression ?',
    })
    await waitFor(() => {
      expect(confirmDialog).toBeVisible()
      expect(getComputedStyle(confirmDialog).opacity).toBe('1')
    })
    await waitFor(() =>
      expect(within(confirmDialog).getByText('Vous serez déconnecté de cet espace.')).toBeVisible(),
    )
    await userEvent.click(within(confirmDialog).getByRole('button', { name: 'Annuler' }))
    await waitFor(() =>
      expect(
        body.queryByRole('alertdialog', { name: 'Confirmer la suppression ?' }),
      ).not.toBeInTheDocument(),
    )
    await waitFor(() => expect(document.activeElement).toBe(deleteTrigger))
  },
}

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const search = canvas.getByRole('searchbox', { name: 'Rechercher un membre' })
    await userEvent.type(search, 'zzzz')
    await expect(canvas.getByText('Aucun membre ne correspond à cette recherche.')).toBeVisible()
    await expect(canvas.queryByRole('combobox', { name: 'Rôle de Camille Durand' })).toBeNull()
    await expect(canvas.getByText('0 sur 4 membres', { exact: false })).toBeVisible()
  },
}
