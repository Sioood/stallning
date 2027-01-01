import { expect, userEvent, within } from 'storybook/test'

import CheckoutPage from './CheckoutPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: CheckoutPage,
  parameters: {
    docs: {
      description: {
        component:
          'Parcours de paiement local déterministe avec coordonnées, moyen de paiement, quantité et code promotionnel.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Checkout',
} satisfies Meta<typeof CheckoutPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OrderCanBeReviewedAndConfirmed: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Finaliser la commande' })).toBeVisible()
    await expect(canvas.getByText('52,00 €', { exact: true })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Augmenter la quantité' }))
    await expect(canvas.getByText('2', { exact: true })).toBeVisible()
    await expect(canvas.getByText('100,00 €', { exact: true })).toBeVisible()

    const promoInput = canvas.getByRole('textbox', { name: 'Code promo' })
    await userEvent.type(promoInput, 'NORTHSTAR10')
    await userEvent.click(canvas.getByRole('button', { name: 'Appliquer' }))
    await expect(canvas.getByText('Code appliqué : −8,00 €')).toBeVisible()
    await expect(canvas.getByText('92,00 €', { exact: true })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Effacer la saisie' }))
    await expect(promoInput).toHaveValue('')
    await expect(promoInput).toHaveFocus()
    await userEvent.type(promoInput, 'NORTHSTAR10')
    await expect(promoInput).toHaveValue('NORTHSTAR10')
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByText('Code appliqué : −8,00 €')).toBeVisible()
    await expect(promoInput).toHaveValue('NORTHSTAR10')

    await userEvent.click(canvas.getByRole('button', { name: /Confirmer et payer/ }))
    await expect(
      canvas.getByText('Commande confirmée pour lea.martin@exemple.fr. Total : 92,00 €.'),
    ).toBeVisible()
  },
}
