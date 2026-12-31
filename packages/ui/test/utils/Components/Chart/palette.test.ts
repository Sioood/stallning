import { describe, expect, it } from 'vitest'

import {
  CHART_PALETTE_SIZE,
  chartPaletteFallback,
  chartPaletteSlot,
  chartSeriesColor,
} from '@/utils/Components/Chart/palette'

describe('chart palette', () => {
  it('provides eight distinct concrete fallback colors', () => {
    const fallbacks = Array.from({ length: CHART_PALETTE_SIZE }, (_, index) =>
      chartPaletteFallback(index),
    )

    expect(new Set(fallbacks).size).toBe(CHART_PALETTE_SIZE)
    for (const fallback of fallbacks) {
      expect(fallback.length).toBeGreaterThan(0)
      expect(fallback).not.toContain('--vis-color')
    }
  })

  it('cycles the palette slot beyond eight series', () => {
    expect(chartPaletteSlot(0)).toBe(0)
    expect(chartPaletteSlot(7)).toBe(7)
    expect(chartPaletteSlot(8)).toBe(0)
    expect(chartPaletteSlot(9)).toBe(1)
  })

  it('resolves implicit series colors with a DS fallback', () => {
    expect(chartSeriesColor(0)).toBe('var(--vis-color0, var(--color-blue-icon))')
    expect(chartSeriesColor(8)).toBe('var(--vis-color0, var(--color-blue-icon))')
    expect(chartSeriesColor(3)).toContain('var(--vis-color3,')
  })

  it('keeps explicit palette tokens but appends a fallback', () => {
    expect(chartSeriesColor(0, 'var(--vis-color4)')).toBe(
      'var(--vis-color4, var(--color-yellow-icon))',
    )
    expect(chartSeriesColor(0, 'var(--vis-color9)')).toBe(
      'var(--vis-color1, var(--color-red-icon))',
    )
  })

  it('leaves concrete explicit colors untouched', () => {
    expect(chartSeriesColor(0, '#123456')).toBe('#123456')
    expect(chartSeriesColor(0, 'rgb(1, 2, 3)')).toBe('rgb(1, 2, 3)')
  })
})
