import { expect, userEvent, within } from 'storybook/test'

import AuthPage from './AuthPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: AuthPage,
  parameters: {
    docs: {
      description: {
        component:
          'Page d’authentification responsive avec connexion, création de compte et réinitialisation simulées localement.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Authentication',
} satisfies Meta<typeof AuthPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AuthenticationFlows: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Ravi de vous revoir' })).toBeVisible()
    const remember = canvas.getByRole('checkbox', {
      name: 'Rester connecté sur cet appareil',
    })
    await expect(remember).toBeChecked()
    await userEvent.click(remember)
    await expect(remember).not.toBeChecked()
    remember.focus()
    await userEvent.keyboard(' ')
    await expect(remember).toBeChecked()

    await userEvent.click(canvas.getByRole('button', { name: 'Se connecter' }))
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Connexion de démonstration prête pour camille@northstar.studio.',
    )

    await userEvent.click(canvas.getByRole('radio', { name: 'Créer un compte' }))
    await expect(canvas.getByRole('heading', { name: 'Créer un compte' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Créer mon compte' }))
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Votre espace de démonstration est prêt pour camille@northstar.studio.',
    )

    await userEvent.click(canvas.getByRole('radio', { name: 'Connexion' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Mot de passe oublié ?' }))
    const resetNotice = canvas.getByRole('status')
    await expect(resetNotice).toHaveTextContent(
      'Un lien de réinitialisation sera envoyé à camille@northstar.studio.',
    )
    await userEvent.click(within(resetNotice).getByRole('button', { name: 'Dismiss alert' }))
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument()

    const signIn = canvas.getByRole('radio', { name: 'Connexion' })
    signIn.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('radio', { name: 'Créer un compte' })).toBeChecked()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(signIn).toBeChecked()
  },
}
