import { VisDonut } from '@unovis/vue'
import { expect, waitFor } from 'storybook/test'

import { trafficSourceData, trafficSourceSeries } from './donut-data'
import Component from './SingleContainer.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const colors = trafficSourceSeries.map(
  (series, index) => series.color ?? `var(--vis-color${index})`,
)

const meta = {
  args: {
    height: 300,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Chart/SingleContainer',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — SingleContainer holding a VisDonut. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector('svg path')).not.toBeNull()
    })
  },
  render: (args) => ({
    components: {
      UIComponent: Component,
      VisDonut,
    },
    setup: () => ({
      args,
      colors,
      data: trafficSourceData,
      value: (d: { value: number }) => d.value,
    }),
    template: `
      <div class="max-w-sm">
        <UIComponent v-bind="args" :data="data" aria-label="Répartition du trafic">
          <VisDonut :value="value" :color="colors" />
        </UIComponent>
      </div>
    `,
  }),
}
