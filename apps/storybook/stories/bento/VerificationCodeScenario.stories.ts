import { expect, userEvent, within } from 'storybook/test'

import { bentoShell } from './decorator'
import VerificationCodeScenario from './VerificationCodeScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: VerificationCodeScenario,
  decorators: [
    bentoShell({
      category: 'Auth',
      description: 'Saisie PIN à 4 chiffres avec alerte info.',
      title: 'Code de vérification',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Code de vérification » : saisie PIN à 4 chiffres, alerte d’état et validation.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Code de vérification',
} satisfies Meta<typeof VerificationCodeScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const validate = canvas.getByRole('button', { name: 'Valider' })

    await expect(validate).toBeDisabled()
    await expect(canvas.getByText('Vérifiez votre boîte mail')).toBeVisible()

    const firstPin = canvas.getByRole('textbox', { name: 'Chiffre 1 sur 4' })
    firstPin.focus()
    await userEvent.keyboard('1234')

    await expect(validate).toBeEnabled()
    await userEvent.click(validate)
    await expect(canvas.getByText('Compte vérifié')).toBeVisible()
  },
}
