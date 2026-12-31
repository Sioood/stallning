import { VisLine, VisXYContainer } from '@unovis/vue'
import { expect, waitFor } from 'storybook/test'

import Component from './Crosshair.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

type Point = { x: number; y: number }

const data: Point[] = Array.from({ length: 12 }, (_, index) => ({
  x: index + 1,
  y: Math.round((Math.sin(index / 2) + 1.5) * 40),
}))

const meta = {
  args: {
    show: true,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Chart/Crosshair',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — Crosshair must sit inside VisXYContainer with data and x accessor. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector('svg path')).not.toBeNull()
    })
  },
  render: (args) => ({
    components: {
      UIChartCrosshair: Component,
      UIComponent: Component,
      VisLine,
      VisXYContainer,
    },
    setup: () => ({ args, data, x: (d: Point) => d.x, y: (d: Point) => d.y }),
    template: `
      <div class="max-w-lg [--vis-crosshair-line-stroke-color:var(--color-primary-text)] [--vis-crosshair-circle-stroke-color:var(--color-primary-text)]">
        <VisXYContainer :data="data" :height="280" tabindex="0" aria-label="Tendance mensuelle">
          <VisLine :x="x" :y="y" />
          <UIComponent v-bind="args" :x="x" :y="y" />
        </VisXYContainer>
      </div>
    `,
  }),
}
