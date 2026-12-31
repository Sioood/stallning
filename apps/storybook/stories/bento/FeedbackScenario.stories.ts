import { expect, userEvent, waitFor, within } from 'storybook/test'

import { bentoShell } from './decorator'
import FeedbackScenario from './FeedbackScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: FeedbackScenario,
  decorators: [
    bentoShell({
      category: 'Feedback',
      description: 'Notation et pavé de signature — les deux entrées au pointeur.',
      title: 'Avis client',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Avis client » : notation par étoiles, signature au pointeur et envoi conditionnel.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Avis client',
} satisfies Meta<typeof FeedbackScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const submit = canvas.getByRole('button', { name: "Envoyer l'avis" })

    await expect(canvas.getByText('Très bien')).toBeVisible()
    await expect(submit).toBeDisabled()

    await userEvent.click(canvas.getByRole('radio', { name: '5 étoiles' }))
    await expect(canvas.getByRole('radio', { name: '5 étoiles' })).toBeChecked()
    await expect(canvas.getByText('Excellent')).toBeVisible()

    const segment = canvasElement.querySelector<HTMLElement>('[data-part="segment"]')
    if (!segment) throw new Error('Signature pad segment not found')
    const rect = segment.getBoundingClientRect()
    const pointer = (x: number, y: number, buttons: number) =>
      new PointerEvent('pointerdown', {
        bubbles: true,
        buttons,
        clientX: rect.left + x,
        clientY: rect.top + y,
        isPrimary: true,
        pointerId: 1,
        pointerType: 'mouse',
      })
    segment.dispatchEvent(pointer(8, 12, 1))
    segment.dispatchEvent(
      new PointerEvent('pointermove', {
        bubbles: true,
        buttons: 1,
        clientX: rect.left + 48,
        clientY: rect.top + 36,
        isPrimary: true,
        pointerId: 1,
        pointerType: 'mouse',
      }),
    )
    segment.dispatchEvent(pointer(48, 36, 0))

    await waitFor(() => expect(submit).toBeEnabled())
    await userEvent.click(submit)
    await expect(canvas.getByText('Merci')).toBeVisible()
    await expect(canvas.getByText('Note 5/5 enregistrée.')).toBeVisible()
  },
}
