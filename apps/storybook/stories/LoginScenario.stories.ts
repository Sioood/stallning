import { expect, userEvent, within } from 'storybook/test'

import { bentoShell } from './bento/decorator'
import LoginScenario from './bento/LoginScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: LoginScenario,
  decorators: [
    bentoShell({
      category: 'Auth',
      description: 'Email, mot de passe et mémorisation de session.',
      title: 'Connexion',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Connexion » : email, mot de passe et mémorisation de session, encadré par PreviewModuleShell et couvert par les interactions clavier.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Login scenario',
} satisfies Meta<typeof LoginScenario>

export default meta
type Story = StoryObj<typeof meta>

export const KeyboardInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const password = canvas.getByLabelText('Mot de passe')
    const passwordToggle = canvas.getByRole('button', { name: 'Afficher le mot de passe' })

    await expect(canvas.getByLabelText('Adresse e-mail')).toHaveValue('marie.dupont@example.com')
    await expect(password).toHaveAttribute('type', 'password')
    passwordToggle.focus()
    await userEvent.keyboard(' ')
    await expect(password).toHaveAttribute('type', 'text')

    await userEvent.type(password, 'motdepassevalide')
    const submit = canvas.getByRole('button', { name: 'Se connecter' })
    submit.focus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('Session ouverte (mémorisée).')
  },
}
