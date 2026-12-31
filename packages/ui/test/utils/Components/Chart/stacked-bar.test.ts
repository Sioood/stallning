import { describe, expect, it } from 'vitest'

import {
  buildStackedBarXAxisModel,
  resolveStackedBarAccessorValue,
  resolveStackedBarXLabel,
} from '@/utils/Components/Chart/stacked-bar'

type Point = { x: number | string; a: number }

describe('resolveStackedBarAccessorValue', () => {
  it('evaluates function accessors with datum and index', () => {
    const datum = { a: 2, x: 1 }

    expect(resolveStackedBarAccessorValue((d: Point) => d.a * 10, datum, 3)).toBe(20)
    expect(resolveStackedBarAccessorValue(5, datum)).toBe(5)
  })

  it('coerces non-finite values to zero', () => {
    expect(resolveStackedBarAccessorValue(Number.NaN, { a: 1, x: 1 })).toBe(0)
  })
})

describe('resolveStackedBarXLabel', () => {
  it('reads numeric and string labels through accessors', () => {
    expect(resolveStackedBarXLabel({ a: 1, x: 2020 }, (d: Point) => d.x)).toBe(2020)
    expect(resolveStackedBarXLabel({ a: 1, x: 'A' }, (d: Point) => d.x)).toBe('A')
  })
})

describe('buildStackedBarXAxisModel', () => {
  it('passes numeric x through unchanged', () => {
    const data: Point[] = [
      { a: 1, x: 2020 },
      { a: 2, x: 2021 },
    ]
    const model = buildStackedBarXAxisModel(data, (d) => d.x)

    expect(model.categorical).toBe(false)
    expect(model.plotX(data[1]!, 1)).toBe(2021)
    expect(model.tickFormat).toBeUndefined()
  })

  it('maps categorical labels to category indices and formats ticks back to labels', () => {
    const data: Point[] = [
      { a: 1, x: 'A' },
      { a: 2, x: 'B' },
      { a: 3, x: 'A' },
    ]
    const model = buildStackedBarXAxisModel(data, (d) => d.x)

    expect(model.categorical).toBe(true)
    expect(model.labels).toEqual(['A', 'B'])
    expect(model.tickValues).toEqual([0, 1])
    expect(model.plotX(data[0]!, 0)).toBe(0)
    expect(model.plotX(data[1]!, 1)).toBe(1)
    expect(model.plotX(data[2]!, 2)).toBe(0)
    expect(model.tickFormat?.(0)).toBe('A')
    expect(model.tickFormat?.(1)).toBe('B')
    expect(model.tickFormat?.(9)).toBe('')
  })

  it('returns a safe model without an x accessor', () => {
    const model = buildStackedBarXAxisModel([{ a: 1, x: 1 }], undefined)

    expect(model.categorical).toBe(false)
    expect(model.plotX({ a: 1, x: 1 }, 0)).toBe(0)
  })
})
