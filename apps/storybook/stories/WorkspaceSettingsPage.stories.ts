import { expect, userEvent, waitFor, within } from 'storybook/test'

import WorkspaceSettingsPage from './WorkspaceSettingsPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: WorkspaceSettingsPage,
  parameters: {
    docs: {
      description: {
        component:
          'Page de paramètres complète pour un espace d’équipe, avec identité, gestion des membres et préférences locales interactives.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Workspace settings',
} satisfies Meta<typeof WorkspaceSettingsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WorkspaceSettingsAreEditable: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('heading', { name: 'Espace de travail' })).toBeVisible()
    await expect(canvas.getByText('3 membres · gérez les personnes qui ont accès.')).toBeVisible()

    const nameInput = canvas.getByRole('textbox', { name: 'Nom de l’espace' })
    const slugInput = canvas.getByRole('textbox', { name: 'Adresse de l’espace' })
    await userEvent.clear(nameInput)
    await userEvent.type(nameInput, 'Équipe Étoile')
    await userEvent.tab()
    await expect(document.activeElement).toBe(slugInput)
    canvas.getByRole('button', { name: 'Enregistrer' }).focus()
    await userEvent.keyboard('{Enter}')
    await expect(slugInput).toHaveValue('equipe-etoile')
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Les paramètres de l’espace ont été enregistrés.',
    )

    await waitFor(() => expect(canvas.getAllByRole('combobox')).toHaveLength(3))
    const [, , roleSelect] = canvas.getAllByRole('combobox')
    if (!roleSelect) throw new Error('Member role select not found')
    await userEvent.click(roleSelect)
    const roleOptions = within(await within(document.body).findByRole('dialog'))
    await userEvent.click(roleOptions.getByText('Administrateur', { exact: true }))
    await waitFor(() =>
      expect(canvas.getAllByRole('combobox')[2]).toHaveTextContent('Administrateur'),
    )

    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Inviter par e-mail' }),
      'lea@exemple.fr',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Inviter' }))
    await expect(canvas.getByText('4 membres · gérez les personnes qui ont accès.')).toBeVisible()
    await expect(canvas.getByText('lea@exemple.fr')).toBeVisible()

    const guestsSwitch = canvas.getByRole('checkbox', { name: 'Invités externes' })
    await expect(guestsSwitch).not.toBeChecked()
    await userEvent.click(guestsSwitch)
    await expect(guestsSwitch).toBeChecked()
  },
}
