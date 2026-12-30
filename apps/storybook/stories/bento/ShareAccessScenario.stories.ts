import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import ShareAccessScenario from './ShareAccessScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: ShareAccessScenario,
  decorators: [
    bentoShell({
      category: 'Feedback',
      description: 'QR code et partage d’accès sécurisé.',
      title: "Partage d'accès",
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Partage d’accès » : QR code, lien d’invitation en lecture seule et copie avec retour visuel.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: "Bento/Partage d'accès",
} satisfies Meta<typeof ShareAccessScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('textbox', { name: "Lien d'invitation" })

    await expect(link).toHaveValue('https://stallning.dev/invite/a8f3k2')
    await expect(canvasElement.querySelector('svg')).not.toBeNull()

    const originalClipboard = navigator.clipboard
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => undefined },
    })
    try {
      await userEvent.click(canvas.getByRole('button', { name: 'Copier le lien' }))
      await waitFor(() => expect(canvas.getByText('Lien copié')).toBeVisible())
      await expect(canvas.getByRole('button', { name: 'Copié' })).toBeVisible()
    } finally {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: originalClipboard,
      })
    }
  },
}
