import { expect, userEvent, waitFor, within } from 'storybook/test'

import TeamPermissionsPage from './TeamPermissionsPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: TeamPermissionsPage,
  parameters: {
    docs: {
      description: {
        component:
          'Gestion d’équipe autonome avec invitations et rôles modifiables. Données de démonstration déterministes.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Team & Permissions',
} satisfies Meta<typeof TeamPermissionsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const RoleAndInvitationInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const role = canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' })
    await userEvent.click(role)
    await userEvent.click(within(document.body).getByRole('option', { name: 'Admin' }))
    await expect(
      canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' }),
    ).toHaveTextContent('Admin')
    await waitFor(() =>
      expect(canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' })).toHaveFocus(),
    )
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Rôle de Nicolas Bernard modifié : Admin',
    )

    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('Vie')
    await userEvent.keyboard('{Enter}')
    await expect(
      canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' }),
    ).toHaveTextContent('Viewer')
    await waitFor(() =>
      expect(canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' })).toHaveFocus(),
    )

    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Home}')
    await userEvent.keyboard('{Enter}')
    await expect(
      canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' }),
    ).toHaveTextContent('Admin')
    await waitFor(() =>
      expect(canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' })).toHaveFocus(),
    )
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Rôle de Nicolas Bernard modifié : Admin',
    )

    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' })).toHaveAttribute(
        'aria-expanded',
        'false',
      ),
    )
    await waitFor(() =>
      expect(canvas.getByRole('combobox', { name: 'Rôle de Nicolas Bernard' })).toHaveFocus(),
    )

    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Inviter par e-mail' }),
      'lea.roux@example.fr',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Envoyer l’invitation' }))
    await expect(canvas.getByText('lea.roux@example.fr')).toBeInTheDocument()
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Invitation envoyée à lea.roux@example.fr',
    )
  },
}
