import { expect, userEvent, within } from 'storybook/test'

import FormsWorkflowPage from './FormsWorkflowPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: FormsWorkflowPage,
  parameters: {
    docs: {
      description: {
        component:
          'Six responsive form and workflow cards for local notification, savings, sound, upload, booking, and feedback scenarios.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Forms & workflows',
} satisfies Meta<typeof FormsWorkflowPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WorkflowsRespondToInput: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('heading', { name: 'Préférences & projets' })).toBeVisible()
    for (const heading of [
      'Notifications',
      'Projet évasion',
      'Volume',
      'Ajouter un document',
      'Réserver un échange',
      'Comment s’est passée votre visite ?',
    ]) {
      await expect(canvas.getByRole('heading', { name: heading })).toBeVisible()
    }

    const updates = canvas.getByRole('checkbox', { name: 'Actualités produit' })
    await expect(updates).toBeChecked()
    await userEvent.click(updates)
    await expect(updates).not.toBeChecked()
    await userEvent.click(canvas.getByRole('button', { name: 'Enregistrer les préférences' }))
    await expect(canvas.getByText('Préférences enregistrées sur cet appareil.')).toBeVisible()

    await expect(canvas.getByRole('radio', { name: '1 sur 5' })).not.toBeChecked()
    await userEvent.click(canvas.getByRole('radio', { name: '4 sur 5' }))
    await expect(canvas.getByRole('radio', { name: '4 sur 5' })).toBeChecked()
    await expect(
      canvas.getByText('Merci, votre note de 4 sur 5 est enregistrée localement.'),
    ).toBeVisible()
    await expect(canvas.getByRole('textbox', { name: 'Un détail à partager ?' })).toBeVisible()
    await expect(canvas.getByLabelText('Date')).toBeVisible()

    await userEvent.click(canvas.getByRole('combobox', { name: 'Heure' }))
    const timeOption = canvasElement.querySelector<HTMLElement>(
      '[data-part="item"][data-value="14:00"]',
    )
    if (!timeOption) throw new Error('14:00 time option was not rendered.')
    await userEvent.click(timeOption)
    await userEvent.click(canvas.getByRole('button', { name: 'Choisir ce créneau' }))
    await expect(canvas.getByText(/Demande de rendez-vous prête pour le/)).toHaveTextContent(
      '14:00',
    )

    const uploadInput = canvas.getByLabelText('Fichier du projet')
    await userEvent.upload(
      uploadInput,
      new File(['Local fixture'], 'brief.pdf', { type: 'application/pdf' }),
    )
    await expect(canvas.getByText('brief.pdf')).toBeVisible()
  },
}
