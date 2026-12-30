import { expect, userEvent, waitFor, within } from 'storybook/test'

import AccountSettingsPage from './AccountSettingsPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: AccountSettingsPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Page de paramètres du compte : profil éditable, préférences de notifications, sécurité et suppression du compte avec confirmation. Fixtures locales et déterministes.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Account settings',
} satisfies Meta<typeof AccountSettingsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AccountSettingsFlows: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Paramètres du compte' })).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'Profil public' })).toBeVisible()

    const nameInput = canvas.getByRole('textbox', { name: 'Nom complet' })
    const bioInput = canvas.getByRole('textbox', { name: 'Bio' })
    await expect(nameInput).toHaveValue('Marie Dupont')
    await expect(bioInput).toHaveValue('Designer produit chez Stallning.')
    await userEvent.clear(nameInput)
    await userEvent.type(nameInput, 'Camille Durand')
    await userEvent.click(canvas.getByRole('button', { name: 'Enregistrer' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('Enregistré')
    await userEvent.type(bioInput, ' ')
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByRole('tab', { name: 'Notifications' }))
    const emailSwitch = canvas.getByRole('checkbox', { name: 'Notifications e-mail' })
    const pushSwitch = canvas.getByRole('checkbox', { name: 'Notifications push' })
    const marketingSwitch = canvas.getByRole('checkbox', { name: 'Offres marketing' })
    await expect(emailSwitch).toBeChecked()
    await expect(pushSwitch).toBeChecked()
    await expect(marketingSwitch).not.toBeChecked()
    await userEvent.click(emailSwitch)
    await userEvent.click(pushSwitch)
    await expect(emailSwitch).not.toBeChecked()
    await expect(pushSwitch).not.toBeChecked()
    await expect(canvas.getByText('Canaux silencieux')).toBeVisible()

    pushSwitch.focus()
    await userEvent.keyboard(' ')
    await expect(pushSwitch).toBeChecked()
    await expect(canvas.queryByText('Canaux silencieux')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByRole('tab', { name: 'Sécurité' }))
    await expect(canvas.getByRole('heading', { name: 'Zone de danger' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Activer la 2FA' }))
    await expect(canvas.getByRole('button', { name: '2FA activée' })).toBeDisabled()
    await expect(canvas.getAllByText('2FA activée')).toHaveLength(2)

    const deleteTrigger = canvas.getByRole('button', { name: 'Supprimer mon compte' })
    await userEvent.click(deleteTrigger)
    const body = within(document.body)
    const cancelDialog = await body.findByRole('alertdialog', {
      name: 'Supprimer le compte ?',
    })
    await waitFor(() => expect(cancelDialog).toBeVisible())
    await expect(
      within(cancelDialog).getByText(
        'Cette action est irréversible. Toutes les données seront perdues.',
      ),
    ).toBeVisible()
    await userEvent.click(within(cancelDialog).getByRole('button', { name: 'Annuler' }))
    await waitFor(() =>
      expect(
        body.queryByRole('alertdialog', { name: 'Supprimer le compte ?' }),
      ).not.toBeInTheDocument(),
    )
    await expect(canvas.queryByText('Compte marqué pour suppression')).not.toBeInTheDocument()

    await userEvent.click(deleteTrigger)
    const confirmDialog = await body.findByRole('alertdialog', {
      name: 'Supprimer le compte ?',
    })
    const confirmButton = within(confirmDialog).getByRole('button', { name: 'Supprimer' })
    confirmButton.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(
        body.queryByRole('alertdialog', { name: 'Supprimer le compte ?' }),
      ).not.toBeInTheDocument(),
    )
    await expect(canvas.getByRole('alert')).toBeVisible()
    await expect(canvas.getByText('Compte marqué pour suppression')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Supprimer mon compte' })).toBeDisabled()
  },
}
