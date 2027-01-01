import { expect, userEvent, waitFor, within } from 'storybook/test'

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
    await userEvent.click(canvas.getByRole('radio', { name: 'Sécurité' }))
    await expect(canvas.getByRole('radio', { name: 'Sécurité' })).toBeChecked()
    await expect(canvas.getByRole('heading', { name: 'Aegis' })).toBeVisible()
    await expect(canvas.queryByRole('heading', { name: 'Atlas' })).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Ajouter à mes outils' }))
    await expect(canvas.getByRole('status').textContent).toBe('Aegis ajouté à vos outils.')
    await expect(canvas.getByText('2 outils ajoutés à votre espace.')).toBeVisible()
    await userEvent.click(canvas.getByRole('radio', { name: 'Tous' }))
    await userEvent.type(canvas.getByRole('searchbox'), 'atlas')
    await expect(canvas.getByRole('heading', { name: 'Atlas' })).toBeVisible()
    await expect(canvas.queryByRole('heading', { name: 'Relay' })).toBeNull()
  },
}

export const SortsAlphabetically: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const selectTrigger = canvas.getByRole('combobox', { name: 'Trier par' })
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

export const KeyboardControls: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const searchbox = canvas.getByRole('searchbox')
    searchbox.focus()
    await userEvent.keyboard('atlas')
    await expect(canvas.getByRole('heading', { name: 'Atlas' })).toBeVisible()
    await expect(canvas.queryByRole('heading', { name: 'Relay' })).toBeNull()

    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Effacer la saisie' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(searchbox).toHaveValue('')
    await expect(searchbox).toHaveFocus()

    const selectTrigger = canvas.getByRole('combobox', { name: 'Trier par' })
    selectTrigger.focus()
    await waitFor(() => expect(selectTrigger).toHaveFocus())
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(selectTrigger).toHaveAttribute('data-state', 'open'))
    await waitFor(() => {
      const content = document.body.querySelector<HTMLElement>(
        '[data-scope="select"][data-part="content"]',
      )
      expect(content).not.toBeNull()
      expect(content?.contains(document.activeElement)).toBe(true)
      expect(content?.querySelector('[data-highlighted]')).not.toBeNull()
    })
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(
        document.body.querySelector(
          '[data-scope="select"][data-part="content"] [data-part="item"][data-value="name"][data-highlighted]',
        ),
      ).not.toBeNull(),
    )
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(selectTrigger).toHaveAttribute('data-state', 'closed'))
    await waitFor(() => expect(selectTrigger).toHaveTextContent('Nom (A à Z)'))
    await waitFor(() => expect(selectTrigger).toHaveFocus())
    await waitFor(() =>
      expect(
        canvas.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent),
      ).toEqual(['Aegis', 'Atlas', 'Pulse', 'Relay', 'Signal', 'Trace']),
    )

    const allFilter = canvas.getByRole('radio', { name: 'Tous' })
    allFilter.focus()
    await waitFor(() => expect(allFilter).toHaveFocus())
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(canvas.getByRole('radio', { name: 'Observabilité' })).toBeChecked())
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Signal' })).toBeVisible())
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(canvas.getByRole('radio', { name: 'Données' })).toBeChecked())
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Atlas' })).toBeVisible())
    await userEvent.keyboard('{ArrowRight}')
    const securityFilter = canvas.getByRole('radio', { name: 'Sécurité' })
    await waitFor(() => expect(securityFilter).toBeChecked())
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Aegis' })).toBeVisible())

    const addButton = canvas.getByRole('button', { name: 'Ajouter à mes outils' })
    addButton.focus()
    await waitFor(() => expect(addButton).toHaveFocus())
    await userEvent.keyboard('{Enter}')
    await expect(addButton).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('status').textContent).toBe('Aegis ajouté à vos outils.')
  },
}

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('searchbox'), 'zzzz')
    await waitFor(() => expect(canvas.getByText('Aucun outil trouvé')).toBeVisible())
    await expect(canvas.getByText('0 résultats')).toBeVisible()
  },
}
