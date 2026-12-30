import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import VolumeSettingsScenario from './VolumeSettingsScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: VolumeSettingsScenario,
  decorators: [
    bentoShell({
      category: 'Forms',
      description: 'Slider de volume et interrupteur muet.',
      title: 'Réglages volume',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Réglages volume » : slider de volume synchronisé avec l’interrupteur muet.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Réglages volume',
} satisfies Meta<typeof VolumeSettingsScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slider = canvas.getByRole('slider', { name: 'Volume' })
    const mute = canvas.getByRole('checkbox', { name: 'Muet' })

    await expect(slider).toHaveAttribute('aria-valuenow', '60')
    await expect(mute).not.toBeChecked()

    mute.focus()
    await userEvent.keyboard(' ')
    await expect(mute).toBeChecked()
    await waitFor(() => expect(slider).toHaveAttribute('aria-valuenow', '0'))
  },
}
