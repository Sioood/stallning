import { useTour } from '@ark-ui/vue/tour'
import { expect, userEvent, waitFor } from 'storybook/test'
import { onMounted } from 'vue'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Tour/Tour',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — starts a dialog tour step. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument
    const close = await waitFor(() => {
      const el = doc.querySelector<HTMLButtonElement>(
        '[data-scope="tour"][data-part="close-trigger"]',
      )
      if (!el) throw new Error('Tour close trigger not found')
      return el
    })
    await expect(close).toHaveAccessibleName('Fermer')
    await userEvent.click(close)
    await waitFor(() =>
      expect(doc.querySelector('[data-scope="tour"][data-part="content"]')).not.toBeVisible(),
    )
  },
  render: () => ({
    components: { UIComponent: Component },
    setup() {
      const tour = useTour({
        steps: [
          {
            actions: [{ action: 'dismiss', label: 'Fermer' }],
            description: "Découvrons ensemble les fonctionnalités principales de l'application.",
            id: 'welcome',
            title: 'Bienvenue !',
            type: 'dialog',
          },
        ],
      })
      onMounted(() => {
        tour.value.start()
      })
      return { tour }
    },
    template: '<UIComponent :tour="tour" />',
  }),
}
