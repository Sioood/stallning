import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import FaqScenario from './FaqScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: FaqScenario,
  decorators: [
    bentoShell({
      category: 'Navigation',
      description: 'FAQ en accordéon avec liens utiles.',
      title: "Centre d'aide",
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Centre d’aide » : accordéon FAQ multi-ouvert et lien de contact support.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: "Bento/Centre d'aide",
} satisfies Meta<typeof FaqScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const shipping = canvas.getByRole('button', { name: /Quels sont les délais de livraison/ })
    const returns = canvas.getByRole('button', { name: /Comment retourner un article/ })

    await expect(shipping).toHaveAttribute('aria-expanded', 'true')
    await expect(returns).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(returns)
    await waitFor(() => expect(returns).toHaveAttribute('aria-expanded', 'true'))
    await waitFor(() =>
      expect(canvas.getByText(/Contactez le support sous 30 jours/)).toBeVisible(),
    )
    await expect(shipping).toHaveAttribute('aria-expanded', 'true')
  },
}
