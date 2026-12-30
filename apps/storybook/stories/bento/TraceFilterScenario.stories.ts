import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import TraceFilterScenario from './TraceFilterScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: TraceFilterScenario,
  decorators: [
    bentoShell({
      category: 'Data',
      description: 'Recherche locale, select et groupe de bascules via un schéma.',
      title: 'Filtrage de traces',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Filtrage de traces » : recherche locale, select et groupe de bascules piloté par schéma, et liste filtrée.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Filtrage de traces',
} satisfies Meta<typeof TraceFilterScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('18 / 18')).toBeVisible()

    const search = canvas.getByRole('searchbox', { name: 'Rechercher' })
    await userEvent.type(search, 'classification')

    await waitFor(() => expect(canvas.getByText('4 / 18')).toBeVisible())
    await expect(canvas.getAllByText('classification ticket')).toHaveLength(4)
    await expect(canvas.queryByText('résumé document')).toBeNull()
  },
}
