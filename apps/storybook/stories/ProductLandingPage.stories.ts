import { expect, userEvent, waitFor, within } from 'storybook/test'

import ProductLandingPage from './ProductLandingPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: ProductLandingPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Page produit éditoriale avec une illustration de vase en CSS originale, un émail sélectionnable, des détails produit dépliables et un retour de panier local uniquement.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Product landing',
} satisfies Meta<typeof ProductLandingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const SelectGlazeAndAddToBag: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Mousse' }))
    await expect(canvas.getByRole('button', { name: 'Mousse' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Argile' })).toHaveFocus()
    await userEvent.tab()
    const addToBag = canvas.getByRole('button', { name: 'Ajouter au panier — 68 $' })
    await expect(addToBag).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('button', { name: 'Ajouté au panier ✓' })).toBeVisible()
    await expect(canvas.getByRole('link', { name: 'Panier (1)' })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Argile' }))
    await expect(canvas.getByRole('button', { name: 'Argile' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(canvas.getByRole('button', { name: 'Ajouter au panier — 68 $' })).toBeVisible()

    const detailsTrigger = canvas.getByRole('button', { name: 'Détails et dimensions' })
    await userEvent.click(detailsTrigger)
    await waitFor(() => expect(canvas.getByText(/Grès tourné à la main/)).toBeVisible())
  },
}
