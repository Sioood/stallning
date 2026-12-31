import { StackedBar, type NumericAccessor, type TooltipConfigInterface } from '@unovis/ts'

import { chartSeriesColor } from '@/utils/Components/Chart/palette'
import {
  resolveStackedBarAccessorValue,
  resolveStackedBarXLabel,
  type ChartStackedBarXAccessor,
} from '@/utils/Components/Chart/stacked-bar'

import type { ChartLegendSeries } from '@/utils/Components/Chart/context'

// oxlint-disable-next-line max-params
export type StackedBarCrosshairTemplate<T extends Record<string, unknown>> = (
  datum: T,
  x: number | Date,
  data: T[],
  leftNearestDatumIndex?: number,
) => string | HTMLElement

export function buildStackedBarDefaultTooltip<T extends Record<string, unknown>>(options: {
  datum: T
  dataIndex?: number
  xAccessor: ChartStackedBarXAccessor<T>
  series: ChartLegendSeries[]
  yAccessors: NumericAccessor<T>[]
  formatValue: (value: number, seriesItem: ChartLegendSeries) => string
}): string {
  const { datum, dataIndex = 0, xAccessor, series, yAccessors, formatValue } = options
  const xLabel = resolveStackedBarXLabel(datum, xAccessor, dataIndex)
  const activeSeries = yAccessors
    .map((accessor, index) => {
      const seriesItem = series[index] ?? {
        key: String(index),
        label: `Item ${index + 1}`,
      }
      return {
        index,
        seriesItem,
        value: resolveStackedBarAccessorValue(accessor, datum, dataIndex),
      }
    })
    .filter((entry) => entry.value > 0)
    .toReversed()

  const rows = activeSeries
    .map(({ index, seriesItem, value }) => {
      const color = chartSeriesColor(index, seriesItem.color)
      const label = formatValue(value, seriesItem)
      return `<span class="flex flex-wrap items-center gap-1 break-words"><span style="display:inline-block;width:0.625rem;height:0.625rem;background:${color}"></span>${seriesItem.label}: ${label}</span>`
    })
    .join(' ')

  return `<div class="max-w-[90vw] flex flex-col items-start gap-1 break-words"><b>${xLabel} ${rows ? `: ${rows}` : ''}</b></div>`
}

/** Unovis crosshair is vertical (X-snapped) only; use bar-row tooltip triggers when horizontal. */
export function buildHorizontalStackedBarTooltipTriggers<T extends Record<string, unknown>>(
  template: StackedBarCrosshairTemplate<T>,
  options: { data: T[]; xAccessor: ChartStackedBarXAccessor<T> },
): NonNullable<TooltipConfigInterface['triggers']> {
  return {
    [StackedBar.selectors.barGroup]: (datum: T, index: number) => {
      const xLabel = resolveStackedBarXLabel(datum, options.xAccessor, index)
      const xValue = typeof xLabel === 'number' ? xLabel : Number(xLabel)
      const x = Number.isFinite(xValue) ? xValue : xLabel
      return template(datum, x as number | Date, options.data, index)
    },
  }
}
