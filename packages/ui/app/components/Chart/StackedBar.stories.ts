import { expect, waitFor } from 'storybook/test'

import {
  formatMusicRevenue,
  musicFormatData,
  musicFormatSeries,
  type MusicFormatRecord,
} from './stacked-bar-data'
import Component from './StackedBar.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

type DerivedRecord = { year: number; streaming: number; download: number }
type CategoricalRecord = { quarter: string; vinyl: number; cd: number }

const derivedData: DerivedRecord[] = [
  { download: 2, streaming: 1, year: 2020 },
  { download: 1, streaming: 3, year: 2021 },
  { download: 4, streaming: 2, year: 2022 },
]

const categoricalData: CategoricalRecord[] = [
  { cd: 3, quarter: 'Trimestre 1 2025', vinyl: 2 },
  { cd: 2, quarter: 'Trimestre 2 2025', vinyl: 4 },
  { cd: 1, quarter: 'Trimestre 3 2025', vinyl: 3 },
]

const manySeriesData = Array.from({ length: 6 }, (_, row) => {
  const record: Record<string, number> = { year: 2018 + row }
  for (let index = 0; index < 9; index++) {
    record[`serie${index}`] = ((row + index) % 5) + 1
  }
  return record
})

const manySeries = Array.from({ length: 9 }, (_, index) => ({
  key: `serie${index}`,
  label: `Série ${index + 1}`,
}))

const meta = {
  args: {
    ariaLabel: "Revenus de l'industrie musicale par format",
    data: musicFormatData.slice(-20),
    height: 450,
    legend: { show: true },
    series: musicFormatSeries,
    valueFormatter: (v: number) => formatMusicRevenue(v),
    x: (d: MusicFormatRecord) => d.year,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Chart/StackedBar',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Empty state — localized guidance instead of an unlabeled chart. */
export const Empty: Story = {
  args: {
    ariaLabel: 'Graphique à barres empilées vide',
    data: [],
    series: undefined,
    x: undefined,
    y: undefined,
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

/** Tooltip follows y accessors (derived values) rather than raw datum fields. */
export const DerivedYAccessors: Story = {
  args: {
    ariaLabel: 'Revenus dérivés par accesseurs y',
    data: derivedData,
    series: [
      { key: 'streaming', label: 'Streaming' },
      { key: 'download', label: 'Download' },
    ],
    valueFormatter: (v: number) => String(v),
    x: (d: DerivedRecord) => d.year,
    y: [(d: DerivedRecord) => d.streaming * 10, (d: DerivedRecord) => d.download * 10],
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector('svg path')).not.toBeNull()
    })
  },
}

/** y-only input without series — fallback legend and tooltip labels stay readable. */
export const YOnly: Story = {
  args: {
    ariaLabel: 'Revenus sans séries explicites',
    data: derivedData,
    series: undefined,
    valueFormatter: (v: number) => String(v),
    x: (d: DerivedRecord) => d.year,
    y: [(d: DerivedRecord) => d.streaming, (d: DerivedRecord) => d.download],
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(2)
    })
  },
}

/** Categorical x labels — numeric category ticks replace NaN labels. */
export const CategoricalX: Story = {
  args: {
    ariaLabel: 'Revenus par trimestre',
    data: categoricalData,
    series: [
      { key: 'vinyl', label: 'Vinyle' },
      { key: 'cd', label: 'CD' },
    ],
    valueFormatter: (v: number) => String(v),
    x: (d: CategoricalRecord) => d.quarter,
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector('svg path')).not.toBeNull()
    })
  },
}

/** Nine series — palette cycles through eight accessible colors. */
export const ManySeries: Story = {
  args: {
    ariaLabel: 'Neuf séries empilées',
    data: manySeriesData as unknown as MusicFormatRecord[],
    series: manySeries,
    valueFormatter: (v: number) => String(v),
    x: (d: MusicFormatRecord) => d.year,
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelectorAll('[role="listitem"]').length).toBe(9)
    })
  },
}
