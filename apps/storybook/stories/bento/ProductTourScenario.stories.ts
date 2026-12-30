import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import ProductTourScenario from './ProductTourScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: ProductTourScenario,
  decorators: [
    bentoShell({
      category: 'Navigation',
      description: "Tour piloté depuis l'extérieur via useTour.",
      title: 'Visite guidée',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Visite guidée » : tour Ark piloté via useTour avec étapes dialogue puis tooltips ciblés. Le play referme le tour à la fin pour laisser les docs et le canvas propres.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Visite guidée',
} satisfies Meta<typeof ProductTourScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Lancer la visite' }))
    await waitFor(() => expect(body.getByText('Bienvenue')).toBeVisible())
    await expect(body.getByText('Trois étapes pour situer les zones principales.')).toBeVisible()

    await userEvent.click(body.getByRole('button', { name: 'next step' }))
    await waitFor(() =>
      expect(body.getByText('Le filtre restreint la liste sans recharger la page.')).toBeVisible(),
    )
    await expect(
      body.getByText('Filtres', { selector: '[data-scope="tour"][data-part="title"]' }),
    ).toBeVisible()

    // End the play on a closed tour so story/docs canvases don't keep a backdrop open.
    await userEvent.click(body.getByRole('button', { name: 'close tour' }))
    await waitFor(() => {
      expect(body.queryByText('Le filtre restreint la liste sans recharger la page.')).toBeNull()
      expect(body.queryByRole('alertdialog')).toBeNull()
    })
  },
}
