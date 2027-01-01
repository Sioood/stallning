import { expect, userEvent, within } from 'storybook/test'

import OrderDetailPage from './OrderDetailPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: OrderDetailPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Page de détail de commande avec historique d’expédition déterministe, articles, récapitulatif de paiement et états de chargement, vide et erreur explicites.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Order detail',
} satisfies Meta<typeof OrderDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { state: 'ready' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Commande #AU-10482' })).toBeVisible()
  },
}
export const Loading: Story = {
  args: { state: 'loading' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { name: 'Chargement de votre commande' }),
    ).toBeVisible()
  },
}
export const Empty: Story = {
  args: { state: 'empty' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Commande introuvable' })).toBeVisible()
  },
}
export const Error: Story = {
  args: { state: 'error' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('alert')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Réessayer' })).toBeVisible()
    await expect(canvas.queryByRole('heading', { name: 'Commande #AU-10482' })).toBeNull()
  },
}
export const ErrorRetry: Story = {
  args: { state: 'error' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Réessayer' }))
    await expect(canvas.getByRole('heading', { name: 'Commande #AU-10482' })).toBeVisible()
  },
}
export const CopyOrderNumber: Story = {
  args: { state: 'ready' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const originalClipboard = navigator.clipboard
    let copiedValue = ''
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (value: string) => {
          copiedValue = value
        },
      },
    })

    try {
      const copyButton = canvas.getByRole('button', { name: 'Copier le numéro de commande' })
      copyButton.focus()
      await userEvent.keyboard('{Enter}')
      await expect(canvas.getByRole('button', { name: 'Numéro de commande copié' })).toBeVisible()
      await expect(copiedValue).toBe('AU-10482')
    } finally {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: originalClipboard,
      })
    }
  },
}
