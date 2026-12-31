import { Line } from '@unovis/ts'
import { VisLine, VisXYContainer } from '@unovis/vue'
import { expect, waitFor } from 'storybook/test'

import Component from './Tooltip.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

type Point = { x: number; y: number }

const data: Point[] = Array.from({ length: 12 }, (_, index) => ({
  x: index + 1,
  y: Math.round((Math.sin(index / 2) + 1.5) * 40),
}))

const meta = {
  args: {
    followCursor: true,
    show: true,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Chart/Tooltip',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — line tooltip triggered from the VisLine selector. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector('svg path')).not.toBeNull()
    })
  },
  render: (args) => ({
    components: {
      UIChartTooltip: Component,
      UIComponent: Component,
      VisLine,
      VisXYContainer,
    },
    setup: () => ({
      args,
      data,
      triggers: {
        [Line.selectors.line]: (datum: Point) => `<div>Jour ${datum.x} : ${datum.y}</div>`,
      },
      x: (d: Point) => d.x,
      y: (d: Point) => d.y,
    }),
    template: `
      <div class="max-w-lg">
        <VisXYContainer :data="data" :height="280" tabindex="0" aria-label="Tendance avec infobulle">
          <VisLine :x="x" :y="y" />
          <UIComponent v-bind="args" :triggers="triggers" />
        </VisXYContainer>
      </div>
    `,
  }),
}
