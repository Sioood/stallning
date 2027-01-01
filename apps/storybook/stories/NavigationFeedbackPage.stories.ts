import { expect, userEvent, within } from 'storybook/test'

import NavigationFeedbackPage from './NavigationFeedbackPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: NavigationFeedbackPage,
  parameters: {
    docs: {
      description: {
        component:
          'Page d’espace de travail responsive couvrant la navigation, la FAQ, les actions de documents, les paramètres, les notifications, l’intégration, les étiquettes et une visite guidée.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Navigation feedback',
} satisfies Meta<typeof NavigationFeedbackPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const QuickSettingsDrawer: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Paramètres rapides' }))
    await expect(body.getByRole('dialog', { name: 'Paramètres rapides' })).toBeVisible()
    const compactSwitch = body.getByRole('checkbox', { name: 'Mise en page compacte' })
    await expect(compactSwitch).not.toBeChecked()
    await userEvent.click(body.getByText('Mise en page compacte'))
    await expect(compactSwitch).toBeChecked()
  },
}

export const NavigationAndFeedbackInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await expect(canvas.getByRole('heading', { name: 'Navigation et retours' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Comment partager un projet ?' })).toBeVisible()
    await expect(canvas.getByText('2 non lues', { exact: true })).toBeVisible()
    await expect(
      canvas.getByRole('progressbar', { name: 'Progression de l’intégration' }),
    ).toHaveAttribute('aria-valuenow', '33')

    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Nouvelle étiquette' }),
      'Feuille de route',
    )
    await userEvent.click(canvas.getByRole('button', { exact: true, name: 'Ajouter' }))
    await expect(canvas.getByText('Feuille de route', { exact: true })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Faire la visite' }))
    await expect(body.getByText('Votre espace en un coup d’œil')).toBeVisible()
  },
}
