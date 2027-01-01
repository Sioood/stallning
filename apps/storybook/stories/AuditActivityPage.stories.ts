import { expect, userEvent, within } from 'storybook/test'

import AuditActivityPage from './AuditActivityPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: AuditActivityPage,
  parameters: {
    docs: {
      description: {
        component:
          'Journal d’audit autonome avec recherche, filtres d’événements et export local simulé.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Audit & activity',
} satisfies Meta<typeof AuditActivityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ActivityCanBeFilteredAndExported: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Audit & activité' })).toBeVisible()
    await expect(canvas.getByText('6 résultats')).toBeVisible()
    const selectTrigger = canvasElement.querySelector('[data-part="trigger"]')
    if (!selectTrigger) throw new Error('Activity filter trigger was not rendered.')
    await userEvent.click(selectTrigger)
    const billingOption = canvasElement.querySelector(
      '[data-part="item"][data-value="Facturation"]',
    )
    if (!billingOption) throw new Error('Billing activity option was not rendered.')
    await userEvent.click(billingOption)
    await expect(canvas.getByText('2 résultats')).toBeVisible()
    await expect(canvas.getByText('A mis à jour le moyen de paiement')).toBeVisible()
    await userEvent.clear(canvas.getByRole('searchbox'))
    await userEvent.type(canvas.getByRole('searchbox'), 'INV-2024-005')
    await expect(canvas.getByText('1 résultat')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Exporter le journal' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('1 événement prêt à être exporté.')
    await userEvent.click(canvas.getByRole('button', { name: 'Effacer' }))
    await expect(canvas.getByText('6 résultats')).toBeVisible()
  },
}

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('searchbox'), 'zzzz')
    await expect(
      await canvas.findByText('Aucun événement ne correspond à ces filtres.'),
    ).toBeVisible()
    await expect(canvas.getByText('0 résultat')).toBeVisible()
  },
}
