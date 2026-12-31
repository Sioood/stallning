import { omitUndefinedValues, pickDefined } from '@/utils/object'

import type { NumericAccessor, StackedBarConfigInterface, StringAccessor } from '@unovis/ts'

const CHART_STACKED_BAR_VIS_PROP_KEYS = [
  'attributes',
  'barMaxWidth',
  'barMinHeight1Px',
  'barMinHeightZeroValue',
  'barPadding',
  'barWidth',
  'color',
  'cursor',
  'dataStep',
  'duration',
  'events',
  'excludeFromDomainCalculation',
  'id',
  'orientation',
  'roundedCorners',
  'xScale',
  'yScale',
] as const satisfies readonly (keyof Omit<
  StackedBarConfigInterface<Record<string, unknown>>,
  'x' | 'y'
>)[]

export interface ChartStackedBarVisPassthrough<
  T extends Record<string, unknown> = Record<string, unknown>,
> {
  attributes?: StackedBarConfigInterface<T>['attributes']
  barMaxWidth?: StackedBarConfigInterface<T>['barMaxWidth']
  barMinHeight1Px?: StackedBarConfigInterface<T>['barMinHeight1Px']
  barMinHeightZeroValue?: StackedBarConfigInterface<T>['barMinHeightZeroValue']
  barPadding?: StackedBarConfigInterface<T>['barPadding']
  barWidth?: StackedBarConfigInterface<T>['barWidth']
  color?: StackedBarConfigInterface<T>['color']
  cursor?: StackedBarConfigInterface<T>['cursor']
  dataStep?: StackedBarConfigInterface<T>['dataStep']
  duration?: StackedBarConfigInterface<T>['duration']
  events?: StackedBarConfigInterface<T>['events']
  excludeFromDomainCalculation?: StackedBarConfigInterface<T>['excludeFromDomainCalculation']
  id?: StackedBarConfigInterface<T>['id']
  orientation?: StackedBarConfigInterface<T>['orientation']
  roundedCorners?: StackedBarConfigInterface<T>['roundedCorners']
  xScale?: StackedBarConfigInterface<T>['xScale']
  yScale?: StackedBarConfigInterface<T>['yScale']
}

export type ChartStackedBarVisPassthroughProps<T extends Record<string, unknown>> = Pick<
  ChartStackedBarVisPassthrough<T>,
  (typeof CHART_STACKED_BAR_VIS_PROP_KEYS)[number]
>

export function pickChartStackedBarVisProps<T extends Record<string, unknown>>(
  source: ChartStackedBarVisPassthrough<T>,
): ChartStackedBarVisPassthroughProps<T> {
  return pickDefined(
    source,
    CHART_STACKED_BAR_VIS_PROP_KEYS,
  ) as ChartStackedBarVisPassthroughProps<T>
}

export function buildChartStackedBarVisBind<T extends Record<string, unknown>>(options: {
  passthrough: ChartStackedBarVisPassthroughProps<T>
  x: NumericAccessor<T>
  y: NumericAccessor<T>[]
  color?: StackedBarConfigInterface<T>['color']
}): StackedBarConfigInterface<T> {
  const { passthrough, x, y, color } = options
  return omitUndefinedValues({
    x,
    y,
    ...pickDefined(passthrough, CHART_STACKED_BAR_VIS_PROP_KEYS),
    ...(color !== undefined ? { color } : {}),
  }) as StackedBarConfigInterface<T>
}

/** StackedBar accepts numeric x values and categorical (string) labels at runtime. */
export type ChartStackedBarXAccessor<T extends Record<string, unknown>> =
  | NumericAccessor<T>
  | StringAccessor<T>

export function resolveStackedBarXLabel<T extends Record<string, unknown>>(
  datum: T,
  xAccessor: ChartStackedBarXAccessor<T>,
  index = 0,
): string | number {
  if (typeof xAccessor === 'function') {
    const value = xAccessor(datum, index)
    return value ?? ''
  }
  return xAccessor ?? ''
}

export function resolveStackedBarAccessorValue<T>(
  accessor: NumericAccessor<T>,
  datum: T,
  index = 0,
): number {
  const raw = typeof accessor === 'function' ? accessor(datum, index) : accessor
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return raw
  }
  return Number(raw) || 0
}

export interface StackedBarXAxisModel<T extends Record<string, unknown>> {
  categorical: boolean
  labels: (string | number)[]
  plotX: NumericAccessor<T>
  tickFormat?: (tick: number | Date) => string
  tickValues?: number[]
}

/**
 * Unovis XY scales are continuous, so categorical x labels are translated to their category
 * index for plotting; the axis tick formatter maps ticks back to the original labels.
 * Numeric x is passed through unchanged.
 */
export function buildStackedBarXAxisModel<T extends Record<string, unknown>>(
  data: T[],
  xAccessor: ChartStackedBarXAccessor<T> | undefined,
): StackedBarXAxisModel<T> {
  const labels: (string | number)[] = []
  const indexByLabel = new Map<string, number>()
  let categorical = false

  if (xAccessor !== undefined && xAccessor !== null) {
    for (let index = 0; index < data.length; index++) {
      const label = resolveStackedBarXLabel(data[index]!, xAccessor, index)
      if (typeof label === 'string') {
        categorical = true
      }
      const key = String(label)
      if (!indexByLabel.has(key)) {
        indexByLabel.set(key, labels.length)
        labels.push(label)
      }
    }
  }

  const plotX: NumericAccessor<T> = (datum: T, index = 0) => {
    if (xAccessor === undefined || xAccessor === null) {
      return 0
    }
    const label = resolveStackedBarXLabel(datum, xAccessor, index)
    if (categorical) {
      return indexByLabel.get(String(label)) ?? 0
    }
    const numeric = typeof label === 'number' ? label : Number(label)
    return Number.isFinite(numeric) ? numeric : 0
  }

  if (!categorical) {
    return { categorical: false, labels, plotX }
  }

  return {
    categorical: true,
    labels,
    plotX,
    tickFormat: (tick) => {
      const label = labels[Math.round(Number(tick))]
      return label === undefined ? '' : String(label)
    },
    tickValues: labels.map((_, index) => index),
  }
}
