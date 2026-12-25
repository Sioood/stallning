import { expect, userEvent, within } from 'storybook/test'

import CatalogPage from './CatalogPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: CatalogPage,
  parameters: {
    docs: {
      description: {
        component:
          'Catalogue d’outils autonome : recherche, catégories, tri et ajout local aux outils de l’espace.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Catalog',
} satisfies Meta<typeof CatalogPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const FiltersAndInstallsTools: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Catalogue' })).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'Signal' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Sécurité' }))
    await expect(canvas.getByRole('heading', { name: 'Aegis' })).toBeVisible()
    await expect(canvas.queryByRole('heading', { name: 'Atlas' })).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Ajouter à mes outils' }))
    await expect(canvas.getByRole('status').textContent).toBe('Aegis ajouté à vos outils.')
    await expect(canvas.getByText('2 outils ajoutés à votre espace.')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Tous' }))
    await userEvent.type(canvas.getByRole('searchbox'), 'atlas')
    await expect(canvas.getByRole('heading', { name: 'Atlas' })).toBeVisible()
    await expect(canvas.queryByRole('heading', { name: 'Relay' })).toBeNull()
  },
}

export const SortsAlphabetically: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const selectTrigger = canvasElement.querySelector('[data-part="trigger"]')
    if (!selectTrigger) throw new Error('Catalog sort trigger was not rendered.')
    await userEvent.click(selectTrigger)
    const nameOption = canvasElement.querySelector('[data-part="item"][data-value="name"]')
    if (!nameOption) throw new Error('Alphabetical sort option was not rendered.')
    await userEvent.click(nameOption)
    const headings = canvas
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent)
    await expect(headings).toEqual(['Aegis', 'Atlas', 'Pulse', 'Relay', 'Signal', 'Trace'])
  },
}
