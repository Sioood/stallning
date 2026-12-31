import { describe, expect, it } from 'vitest'

import { buildStackedBarDefaultTooltip } from '@/utils/Components/Chart/stacked-bar-tooltip'

type Point = { year: number; streaming: number; download: number }

const point: Point = { download: 2, streaming: 1, year: 2020 }

const series = [
  { key: 'streaming', label: 'Streaming' },
  { key: 'download', label: 'Download' },
]

describe('buildStackedBarDefaultTooltip', () => {
  it('evaluates y accessors instead of reading raw datum keys', () => {
    const html = buildStackedBarDefaultTooltip({
      datum: point,
      formatValue: (value) => String(value),
      series,
      xAccessor: (d: Point) => d.year,
      yAccessors: [(d: Point) => d.streaming * 10, (d: Point) => d.download * 10],
    })

    expect(html).toContain('2020')
    expect(html).toContain('Streaming: 10')
    expect(html).toContain('Download: 20')
  })

  it('labels fallback series when y is provided without series', () => {
    const html = buildStackedBarDefaultTooltip({
      datum: point,
      formatValue: (value) => String(value),
      series: [],
      xAccessor: (d: Point) => d.year,
      yAccessors: [(d: Point) => d.streaming, (d: Point) => d.download],
    })

    expect(html).toContain('Item 1: 1')
    expect(html).toContain('Item 2: 2')
  })

  it('uses categorical x labels and concrete palette fallbacks', () => {
    const html = buildStackedBarDefaultTooltip({
      datum: { amount: 3, quarter: 'Trimestre 1 2025' },
      formatValue: (value) => String(value),
      series: [{ key: 'amount', label: 'Montant' }],
      xAccessor: (d: { quarter: string }) => d.quarter,
      yAccessors: [(d: { amount: number }) => d.amount],
    })

    expect(html).toContain('Trimestre 1 2025')
    expect(html).toContain('var(--vis-color0, var(--color-blue-icon))')
  })
})
