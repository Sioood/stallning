import { expect, userEvent, within } from 'storybook/test'

import { bentoShell } from './decorator'
import RepoBrowserScenario from './RepoBrowserScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: RepoBrowserScenario,
  decorators: [
    bentoShell({
      category: 'Navigation',
      description: "Arborescence de sélection, état déplié piloté de l'extérieur.",
      title: 'Explorateur de fichiers',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Explorateur de fichiers » : arborescence dépliée par défaut et sélection contrôlée.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Explorateur de fichiers',
} satisfies Meta<typeof RepoBrowserScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('scripts/tokens.config.ts')).toBeVisible()
    await expect(canvas.getByRole('tree')).toBeVisible()

    await userEvent.click(canvas.getByRole('treeitem', { name: 'app.vue' }))
    await expect(canvas.getByText('app/app.vue')).toBeVisible()
    await expect(canvas.queryByText('scripts/tokens.config.ts')).toBeNull()
  },
}
