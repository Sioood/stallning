import { expect, userEvent, within } from 'storybook/test'

import { bentoShell } from './decorator'
import NotificationPrefsScenario from './NotificationPrefsScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: NotificationPrefsScenario,
  decorators: [
    bentoShell({
      category: 'Forms',
      description: 'Switches pour canaux e-mail, push et marketing.',
      title: 'Préférences notifications',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Préférences notifications » : interrupteurs par canal et alerte lorsque tout est désactivé.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Préférences notifications',
} satisfies Meta<typeof NotificationPrefsScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const email = canvas.getByRole('checkbox', { name: 'Notifications e-mail' })
    const push = canvas.getByRole('checkbox', { name: 'Notifications push' })
    const marketing = canvas.getByRole('checkbox', { name: 'Offres marketing' })

    await expect(email).toBeChecked()
    await expect(push).toBeChecked()
    await expect(marketing).not.toBeChecked()

    email.focus()
    await userEvent.keyboard(' ')
    push.focus()
    await userEvent.keyboard(' ')

    await expect(email).not.toBeChecked()
    await expect(push).not.toBeChecked()
    await expect(canvas.getByText('Aucune alerte active')).toBeVisible()
  },
}
