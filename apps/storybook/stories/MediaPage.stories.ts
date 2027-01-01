import { expect, userEvent, waitFor, within } from 'storybook/test'

import MediaPage from './MediaPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: MediaPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Médiathèque de démonstration autonome avec recherche, filtres et aperçus déterministes. Aucune connexion réseau.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Media',
} satisfies Meta<typeof MediaPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SearchAndFilterMedia: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Médiathèque' })).toBeVisible()
    await expect(canvas.getByText('6 éléments affichés')).toBeVisible()

    const imageFilter = canvas.getByRole('radio', { name: 'Image' })
    await userEvent.click(imageFilter)
    await expect(imageFilter).toBeChecked()
    await expect(canvas.getByText('3 éléments affichés')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Ouvrir Campagne été · hero' })).toBeVisible()

    const searchbox = canvas.getByPlaceholderText('Nom ou type de fichier')
    searchbox.focus()
    await userEvent.type(searchbox, 'portrait')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.getByText('1 élément affiché')).toBeVisible())
    const portraitCard = canvas.getByRole('button', { name: 'Ouvrir Portrait équipe' })
    await expect(portraitCard).toBeVisible()

    await userEvent.clear(searchbox)
    await expect(searchbox).toHaveValue('')

    portraitCard.focus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('Portrait équipe sélectionné.')

    await userEvent.click(canvas.getByRole('button', { name: 'Importer des fichiers' }))
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Sélecteur de fichiers prêt pour l’import.',
    )
  },
}

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('searchbox', { name: 'Rechercher' }), 'zzzz')
    await waitFor(() => expect(canvas.getByText('Aucun fichier trouvé')).toBeVisible())
  },
}
