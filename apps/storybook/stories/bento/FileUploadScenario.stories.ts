import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import FileUploadScenario from './FileUploadScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: FileUploadScenario,
  decorators: [
    bentoShell({
      category: 'Forms',
      description: 'Zone de dépôt avec progression de téléversement.',
      title: 'Téléversement document',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Téléversement document » : zone de dépôt activable au clavier, progression simulée et alerte de réception.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Téléversement document',
} satisfies Meta<typeof FileUploadScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dropzone = canvasElement.querySelector<HTMLElement>(
      '[data-scope="file-upload"][data-part="dropzone"]',
    )
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="file"]')
    if (!dropzone || !input) throw new Error('FileUpload dropzone or input not found')

    let activations = 0
    input.addEventListener('click', (event) => {
      event.preventDefault()
      activations += 1
    })

    await expect(canvas.getByText('Contrat signé')).toBeVisible()
    dropzone.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(activations).toBe(1))
  },
}
