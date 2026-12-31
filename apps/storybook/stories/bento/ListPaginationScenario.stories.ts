import { expect, userEvent, within } from 'storybook/test'

import { bentoShell } from './decorator'
import ListPaginationScenario from './ListPaginationScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: ListPaginationScenario,
  decorators: [
    bentoShell({
      category: 'Data',
      description: 'Liste, chips, segments et pagination.',
      title: 'Liste paginée',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Liste paginée » : filtres actifs en chips, bascule liste/grille et pagination locale.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Liste paginée',
} satisfies Meta<typeof ListPaginationScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('button', { name: 'Action pour Actifs' })).toBeVisible()
    await expect(canvas.getByText('Projet 2', { exact: true })).toBeVisible()
    await expect(canvas.queryByText('Projet 1', { exact: true })).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Action pour Actifs' }))
    await expect(canvas.getByText('Aucun filtre actif')).toBeVisible()
    await expect(canvas.getByText('Projet 1', { exact: true })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'page 2' }))
    await expect(canvas.getByText('Projet 11', { exact: true })).toBeVisible()
    await expect(canvas.queryByText('Projet 1', { exact: true })).toBeNull()

    await userEvent.click(canvas.getByRole('radio', { name: 'Grille' }))
    await expect(canvas.getByRole('radio', { name: 'Grille' })).toBeChecked()
  },
}
