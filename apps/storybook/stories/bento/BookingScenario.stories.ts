import { expect, userEvent, waitFor, within } from 'storybook/test'

import BookingScenario from './BookingScenario.vue'
import { bentoShell } from './decorator'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: BookingScenario,
  decorators: [
    bentoShell({
      category: 'Forms',
      description: 'Sélecteur de date et compteurs numériques.',
      title: 'Réservation',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Mini-scénario bento « Réservation » : date d’arrivée, nombre de personnes/nuits et récapitulatif en direct.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'Bento/Réservation',
} satisfies Meta<typeof BookingScenario>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await expect(canvas.getByText('Choisir une date')).toBeVisible()

    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-part="trigger"]')
    if (!trigger) throw new Error('Date picker trigger not found')
    await userEvent.click(trigger)

    const day = await waitFor(() => {
      const cell = document.body.querySelector<HTMLElement>(
        '[data-part="table-cell-trigger"]:not([data-disabled])',
      )
      if (!cell) throw new Error('Enabled day cell not found')
      return cell
    })
    await userEvent.click(day)

    await waitFor(() =>
      expect(canvasElement.querySelector<HTMLInputElement>('[data-part="input"]')?.value).not.toBe(
        '',
      ),
    )
    await expect(canvas.getByText(/nuit\(s\) · 2 personne\(s\)/)).toBeVisible()

    const guests = canvas.getByRole('spinbutton', { name: 'Personnes' })
    guests.focus()
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(canvas.getByText(/3 personne\(s\)/)).toBeVisible())
    await expect(body.queryByRole('dialog')).toBeNull()
  },
}
