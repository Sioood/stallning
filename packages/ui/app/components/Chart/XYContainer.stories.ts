import { VisLine } from '@unovis/vue'
import { expect, waitFor } from 'storybook/test'

import Component from './XYContainer.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

type Point = { x: number; y: number }

const data: Point[] = Array.from({ length: 12 }, (_, index) => ({
  x: index + 1,
  y: Math.round((Math.sin(index / 2) + 1.5) * 40),
}))

const meta = {
  args: {
    height: 280,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Chart/XYContainer',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — XYContainer holding a VisLine. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector('svg path')).not.toBeNull()
    })
  },
  render: (args) => ({
    components: {
      UIComponent: Component,
      VisLine,
    },
    setup: () => ({
      args,
      data,
      x: (d: Point) => d.x,
      y: (d: Point) => d.y,
    }),
    template: `
      <div class="max-w-lg">
        <UIComponent v-bind="args" :data="data" aria-label="Série temporelle">
          <VisLine :x="x" :y="y" />
        </UIComponent>
      </div>
    `,
  }),
}
