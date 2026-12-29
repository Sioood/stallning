import { expect, userEvent, within } from 'storybook/test'

import ProfileScenario from '../../../packages/ui/.playground/app/components/previews/modules/ProfileScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: ProfileScenario,
  title: 'Bento/Profile scenario',
} satisfies Meta<typeof ProfileScenario>

export default meta
type Story = StoryObj<typeof meta>

export const KeyboardInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const name = canvas.getByDisplayValue('Marie Dupont')
    const bio = canvas.getByDisplayValue('Designer produit chez Stallning.')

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
