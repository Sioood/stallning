import { expect, userEvent, within } from 'storybook/test'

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

    await userEvent.click(canvas.getByRole('button', { name: 'Supprimer le compte' }))
    await expect(canvas.getByRole('group', { name: 'Confirmer la suppression ?' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Annuler' }))
    await expect(
      canvas.queryByRole('group', { name: 'Confirmer la suppression ?' }),
    ).not.toBeInTheDocument()
  },
}
