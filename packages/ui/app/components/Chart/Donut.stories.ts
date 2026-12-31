import { expect, waitFor } from 'storybook/test'

import { formatTrafficPercent, trafficSourceData, trafficSourceSeries, value } from './donut-data'
import Component from './Donut.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const manyCategoriesData = Array.from({ length: 10 }, (_, index) => ({
  label: `Catégorie ${index + 1}`,
  value: index + 1,
}))

const longLabelData = [
  { label: 'Organic search from very long campaign name', value: 42 },
  { label: 'Direct traffic from returning visitors', value: 28 },
  { label: 'Referral partners and affiliate programs', value: 30 },
]

const meta = {
  args: {
    ariaLabel: 'Répartition du trafic par source',
    centralLabel: '100%',
    centralSubLabel: 'Traffic share',
    data: trafficSourceData,
    height: 300,
    legend: { show: true },
    series: trafficSourceSeries,
    value,
    valueFormatter: (v: number) => formatTrafficPercent(v),
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Chart/Donut',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector('svg path')).not.toBeNull()
    })
  },
}

/** Empty state — localized guidance instead of an unlabeled chart. */
export const Empty: Story = {
  args: {
    ariaLabel: 'Graphique en anneau vide',
    data: [],
    value: undefined,
  },
  play: async ({ canvasElement }) => {
    const status = await waitFor(() => {
      const el = canvasElement.querySelector<HTMLElement>('[role="status"]')
      if (!el) throw new Error('Empty state not rendered')
      return el
    })
    await expect(status.textContent).toContain('Fournissez')
  },
}

/** Ten categories — palette cycles through eight accessible colors instead of black. */
export const ManyCategories: Story = {
  args: {
    ariaLabel: 'Traffic par catégorie',
    centralLabel: '10',
    centralSubLabel: 'Categories',
    data: manyCategoriesData,
    label: (d: { label: string }) => d.label,
    series: undefined,
    value: (d: { value: number }) => d.value,
    valueFormatter: (v: number) => String(v),
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelectorAll('svg path').length).toBeGreaterThan(0)
    })
  },
}

/** Long labels — tooltip wraps without being clipped at narrow widths. */
export const LongLabels: Story = {
  args: {
    ariaLabel: 'Traffic avec libellés longs',
    centralLabel: '100',
    centralSubLabel: 'Long labels',
    data: longLabelData,
    label: (d: { label: string }) => d.label,
    series: undefined,
    value: (d: { value: number }) => d.value,
    valueFormatter: (v: number) => formatTrafficPercent(v),
  },
}
