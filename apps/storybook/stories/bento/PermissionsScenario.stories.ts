import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import PermissionsScenario from './PermissionsScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: PermissionsScenario,
  decorators: [
    bentoShell({
      category: 'Forms',
      description: "Arborescence à cases : les parents reflètent l'état indéterminé.",
      title: 'Permissions du rôle',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Permissions du rôle » : arborescence à cases avec état indéterminé des parents et compteur.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Permissions du rôle',
} satisfies Meta<typeof PermissionsScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('1 permission(s) accordée(s)')).toBeVisible()

    const write = canvas.getByRole('checkbox', { name: 'Basculer Écriture' })
    await userEvent.click(write)
    await waitFor(() => expect(canvas.getByText('2 permission(s) accordée(s)')).toBeVisible())
    await expect(write).toBeChecked()
  },
}
