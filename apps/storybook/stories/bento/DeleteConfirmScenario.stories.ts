import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import DeleteConfirmScenario from './DeleteConfirmScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: DeleteConfirmScenario,
  decorators: [
    bentoShell({
      category: 'Feedback',
      description: 'Zone de danger et dialogue de confirmation.',
      title: 'Suppression',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Suppression » : action destructrice, dialogue de confirmation et confirmation visuelle.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Suppression',
} satisfies Meta<typeof DeleteConfirmScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Supprimer le projet' }))
    await waitFor(() => expect(body.getByRole('dialog')).toBeVisible())
    await expect(body.getByText('Supprimer le projet ?')).toBeVisible()

    await userEvent.click(body.getByRole('button', { name: 'Supprimer' }))
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument())
    await expect(canvas.getByText('Projet supprimé')).toBeVisible()
  },
}
