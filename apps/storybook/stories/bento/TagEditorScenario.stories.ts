import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import TagEditorScenario from './TagEditorScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: TagEditorScenario,
  decorators: [
    bentoShell({
      category: 'Forms',
      description: "Saisie libre de tags à côté d'une combobox filtrable.",
      title: 'Étiquettes et responsable',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Étiquettes et responsable » : saisie libre de tags et sélection filtrée d’un responsable.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Étiquettes et responsable',
} satisfies Meta<typeof TagEditorScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    const tagsInput = canvas.getByRole('combobox', { name: 'Étiquettes' })
    await userEvent.type(tagsInput, 'tokens')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.getAllByText('tokens')).toHaveLength(2))
    await expect(tagsInput).toHaveValue('')

    const ownerInput = canvas.getByRole('combobox', { name: 'Responsable' })
    await userEvent.click(canvas.getByRole('button', { name: 'Toggle suggestions' }))
    await userEvent.click(await body.findByRole('option', { name: 'Clara Nguyen' }))
    await waitFor(() => expect(ownerInput).toHaveValue('Clara Nguyen'))
  },
}
