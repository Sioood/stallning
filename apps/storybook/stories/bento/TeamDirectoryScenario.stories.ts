import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import TeamDirectoryScenario from './TeamDirectoryScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: TeamDirectoryScenario,
  decorators: [
    bentoShell({
      category: 'Data',
      description: 'Avatars à initiales et recherche débouncée.',
      title: "Annuaire d'équipe",
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Annuaire d’équipe » : pile d’avatars à initiales et filtrage débouncé par nom ou rôle.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: "Bento/Annuaire d'équipe",
} satisfies Meta<typeof TeamDirectoryScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const search = canvas.getByRole('searchbox', { name: "Filtrer l'équipe" })

    await expect(canvas.getByText('5 membres')).toBeVisible()
    await expect(canvas.getByText('Marie Dupont')).toBeVisible()

    await userEvent.type(search, 'Clara')
    await waitFor(() => expect(canvas.queryByText('Marie Dupont')).toBeNull())
    await expect(canvas.getByText('Clara Nguyen')).toBeVisible()
    await expect(canvas.getByText('Produit')).toBeVisible()
  },
}
