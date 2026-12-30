import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import SearchFiltersScenario from './SearchFiltersScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: SearchFiltersScenario,
  decorators: [
    bentoShell({
      category: 'Forms',
      description: 'Recherche, popover filtres et chips actifs.',
      title: 'Recherche et filtres',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Recherche et filtres » : recherche locale, popover de filtres statut/premium et résultat filtré.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Recherche et filtres',
} satisfies Meta<typeof SearchFiltersScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await expect(canvas.getByText(/24 résultats/)).toBeVisible()

    const filters = canvas.getByRole('button', { name: 'Filtres' })
    await userEvent.click(filters)
    await waitFor(() => expect(filters).toHaveAttribute('aria-expanded', 'true'))

    const statusTrigger = await body.findByRole('combobox', { name: 'Statut' })
    await userEvent.click(statusTrigger)
    await userEvent.click(await body.findByRole('option', { name: 'Archivé' }))
    await waitFor(() => expect(canvas.getByText(/6 résultats/)).toBeVisible())

    const premium = body.getByRole('checkbox', { name: 'Premium uniquement' })
    premium.focus()
    await userEvent.keyboard(' ')
    await waitFor(() => expect(canvas.getByText(/2 résultats/)).toBeVisible())
    await expect(canvas.getByText(/· Archivé/)).toBeVisible()
  },
}
