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

    const list = canvas.getByRole('list', { name: 'Traces filtrées' })
    await expect(list).toHaveAttribute('tabindex', '0')
    list.focus()
    await expect(document.activeElement).toBe(list)

    const search = canvas.getByRole('searchbox', { name: 'Rechercher' })
    await userEvent.type(search, 'classification')

    await waitFor(() => expect(canvas.getByText('4 / 18')).toBeVisible())
    await expect(canvas.getAllByText('classification ticket')).toHaveLength(4)
    await expect(canvas.queryByText('résumé document')).toBeNull()
  },
}

export const StatusFilter: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    const filtersButton = canvas.queryByRole('button', { name: 'Filtres' })
    if (filtersButton) {
      await userEvent.click(filtersButton)
    }

    const statusTrigger = await waitFor(() => {
      const trigger = body.getByRole('combobox', { name: 'Statut' })
      expect(trigger).toBeVisible()
      return trigger
    })
    await userEvent.click(statusTrigger)
    await userEvent.click(await body.findByRole('option', { name: 'Erreur' }))
    await waitFor(() => expect(canvas.getByText('4 / 18')).toBeVisible())
    await expect(canvas.getAllByText('génération réponse')).toHaveLength(4)

    if (filtersButton) {
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(body.queryByRole('combobox', { name: 'Statut' })).toBeNull())
    }
  },
}
