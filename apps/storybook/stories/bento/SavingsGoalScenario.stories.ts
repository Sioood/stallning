import { expect, userEvent, within } from 'storybook/test'

import { bentoShell } from './decorator'
import SavingsGoalScenario from './SavingsGoalScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: SavingsGoalScenario,
  decorators: [
    bentoShell({
      category: 'Data',
      description: 'Jauge circulaire, badges de statut et objectif.',
      title: "Objectif d'épargne",
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Objectif d’épargne » : jauge circulaire, contribution +500 € et badge de tendance.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: "Bento/Objectif d'épargne",
} satisfies Meta<typeof SavingsGoalScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const progress = canvas.getByRole('progressbar', { name: 'Progression de l’objectif' })

    await expect(progress).toHaveAttribute('aria-valuenow', '75')
    await expect(canvas.getByText('Stable')).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: '+500 €' }))
    await expect(canvas.getByText('+7 %')).toBeVisible()
    await expect(progress).toHaveAttribute('aria-valuenow', '80')
  },
}
