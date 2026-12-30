import { expect, userEvent, waitFor, within } from 'storybook/test'

import MediaDetailPage from './MediaDetailPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: MediaDetailPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Fiche film autonome avec catalogue latéral, note, actions, fiche technique et sections repliables. Affiche locale tokenisée, aucune connexion réseau.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Media detail',
} satisfies Meta<typeof MediaDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const MovieDetailInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Requiem for a Dream (2000)' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Affiche de Requiem for a Dream' })).toBeVisible()

    const homeTab = canvas.getByRole('tab', { name: 'Accueil' })
    await expect(homeTab).toHaveAttribute('aria-selected', 'true')
    await userEvent.click(canvas.getByRole('tab', { name: 'Favoris' }))
    await expect(canvas.getByRole('tab', { name: 'Favoris' })).toHaveAttribute(
      'aria-selected',
      'true',
    )

    const bookmark = canvas.getByRole('button', { name: 'Marque-page' })
    await expect(bookmark).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(bookmark)
    await expect(bookmark).toHaveAttribute('aria-pressed', 'true')
    await expect(bookmark).toHaveTextContent('Enregistré')

    const like = canvas.getByRole('button', { name: "J'aime" })
    like.focus()
    await userEvent.keyboard(' ')
    await expect(like).toHaveAttribute('aria-pressed', 'true')

    const dislike = canvas.getByRole('button', { name: "Je n'aime pas" })
    await userEvent.click(dislike)
    await expect(dislike).toHaveAttribute('aria-pressed', 'true')

    const status = canvas.getByRole('status')
    await userEvent.click(canvas.getByRole('button', { name: 'Voir la bande-annonce' }))
    await expect(status).toHaveTextContent('Bande-annonce indisponible dans cette démo hors-ligne.')

    await userEvent.click(canvas.getByRole('button', { name: 'Film suivant : Memento (2000)' }))
    await expect(status).toHaveTextContent('Navigation suivante : Memento (2000) (démo).')
    await userEvent.click(
      canvas.getByRole('button', { name: 'Film précédent : American Beauty (1999)' }),
    )
    await expect(status).toHaveTextContent('Navigation précédente : American Beauty (1999) (démo).')

    await userEvent.click(canvas.getByRole('button', { name: 'IMDb' }))
    await expect(status).toHaveTextContent('Fiche IMDb indisponible dans cette démo hors-ligne.')

    await userEvent.click(canvas.getByRole('button', { name: 'Partager' }))
    await expect(status).toHaveTextContent('Partage de démonstration : lien du film prêt.')

    const crewTrigger = canvas.getByRole('button', { name: 'Équipe artistique' })
    await expect(crewTrigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(crewTrigger)
    await waitFor(() => expect(crewTrigger).toHaveAttribute('aria-expanded', 'true'))
    await expect(canvas.getByText('Réalisation —')).toBeVisible()

    const awardsTrigger = canvas.getByRole('button', { name: /Distinctions/ })
    await expect(awardsTrigger).toHaveAttribute('aria-expanded', 'true')
    awardsTrigger.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(awardsTrigger).toHaveAttribute('aria-expanded', 'false'))
  },
}
