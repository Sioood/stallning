import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import DocumentMenuScenario from './DocumentMenuScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: DocumentMenuScenario,
  decorators: [
    bentoShell({
      category: 'Navigation',
      description: 'Menu contextuel, tooltip et collapsible.',
      title: 'Actions document',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Actions document » : menu d’actions, tooltip d’aide et métadonnées repliables.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Actions document',
} satisfies Meta<typeof DocumentMenuScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await expect(canvas.getByRole('button', { name: 'Actions sur le document' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Document' }))
    await waitFor(() => expect(body.getByRole('menuitem', { name: 'Exporter' })).toBeVisible())
    await userEvent.click(body.getByRole('menuitem', { name: 'Exporter' }))
    await expect(canvas.getByText('Dernière action : Exporter')).toBeVisible()

    const metadata = canvas.getByRole('button', { name: /Métadonnées/ })
    await expect(metadata).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(metadata)
    await waitFor(() => expect(canvas.getByText('Marie Dupont')).toBeVisible())
  },
}
