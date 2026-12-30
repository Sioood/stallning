import { expect, userEvent, within } from 'storybook/test'

import { bentoShell } from './bento/decorator'
import ProfileScenario from './bento/ProfileScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: ProfileScenario,
  decorators: [
    bentoShell({
      category: 'Forms',
      description: 'Profil public avec badge d’enregistrement.',
      title: 'Profil utilisateur',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Profil utilisateur » : édition du profil public et état modifié/enregistré, encadré par PreviewModuleShell.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Profile scenario',
} satisfies Meta<typeof ProfileScenario>

export default meta
type Story = StoryObj<typeof meta>

export const KeyboardInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const name = canvas.getByLabelText('Nom complet')
    const bio = canvas.getByLabelText('Bio')

    await expect(name).toHaveValue('Marie Dupont')
    await expect(bio).toHaveValue('Designer produit chez Stallning.')

    await userEvent.clear(name)
    await userEvent.type(name, 'Camille Durand')
    await userEvent.clear(bio)
    await userEvent.type(bio, 'Designer produit')
    await expect(canvas.getByText('Modifié')).toBeVisible()

    const save = canvas.getByRole('button', { name: 'Enregistrer' })
    save.focus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByText('Enregistré')).toBeVisible()
  },
}
