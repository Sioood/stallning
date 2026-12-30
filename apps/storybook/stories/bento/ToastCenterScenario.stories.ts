import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import ToastCenterScenario from './ToastCenterScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: ToastCenterScenario,
  decorators: [
    bentoShell({
      category: 'Feedback',
      description: 'Toasts info / succès / warning / erreur.',
      title: 'Centre notifications',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Centre notifications » : déclencheurs de toasts par intention et pile de notifications Ark.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Centre notifications',
} satisfies Meta<typeof ToastCenterScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Succès' }))
    await waitFor(() => expect(body.getByText('Notification de démonstration.')).toBeVisible())
    await expect(body.getAllByText('Succès').length).toBeGreaterThan(1)

    await userEvent.click(canvas.getByRole('button', { name: 'Erreur' }))
    await waitFor(() => expect(body.getAllByText('Notification de démonstration.')).toHaveLength(2))
  },
}
