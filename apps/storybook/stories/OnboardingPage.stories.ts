import { expect, userEvent, within } from 'storybook/test'

import OnboardingPage from './OnboardingPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: OnboardingPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Parcours d’accueil autonome pour configurer un espace de travail. Progression et checklist locales, sans requête réseau.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Onboarding',
} satisfies Meta<typeof OnboardingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const CompletesSetupChecklist: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Bienvenue, Camille.' })).toBeVisible()
    const progressbar = canvas.getByRole('progressbar', { name: 'Configuration terminée' })
    await expect(progressbar).toHaveAttribute('aria-valuenow', '25')
    await expect(
      canvas.getByRole('heading', { level: 2, name: 'Invitez votre équipe' }),
    ).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Continuer' }))
    await expect(
      canvas.getByRole('heading', { level: 2, name: 'Importez vos ressources' }),
    ).toBeVisible()
    await expect(progressbar).toHaveAttribute('aria-valuenow', '50')

    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Marquer Créez votre premier projet terminé' }),
    )
    await expect(progressbar).toHaveAttribute('aria-valuenow', '75')
    await userEvent.click(canvas.getByRole('button', { name: 'Continuer' }))
    await expect(canvas.getByRole('button', { name: 'Terminer la configuration' })).toBeVisible()
  },
}
export const CompletesSetupChecklistWithKeyboard: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', {
      name: 'Marquer Créez votre premier projet terminé',
    })

    const progressbar = canvas.getByRole('progressbar', { name: 'Configuration terminée' })

    checkbox.focus()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(checkbox).toBeChecked()
    await expect(progressbar).toHaveAttribute('aria-valuenow', '50')

    const continueButton = canvas.getByRole('button', { name: 'Continuer' })
    continueButton.focus()
    await expect(continueButton).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(progressbar).toHaveAttribute('aria-valuenow', '75')
  },
}
