<script setup lang="ts" generic="T extends Record<string, unknown>">
import {
  Orientation,
  Position,
  type ColorAccessor,
  type NumericAccessor,
  type StackedBarConfigInterface,
} from '@unovis/ts'
import { VisStackedBar } from '@unovis/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { buildChartCrosshairVisBind } from '@/utils/Components/Chart/crosshair'
import { parseChartLegendPlacement } from '@/utils/Components/Chart/legend-placement'
import { chartSeriesColor } from '@/utils/Components/Chart/palette'
import {
  buildChartStackedBarVisBind,
  buildStackedBarXAxisModel,
  pickChartStackedBarVisProps,
  resolveStackedBarAccessorValue,
  resolveStackedBarXLabel,
  type ChartStackedBarVisPassthrough,
  type ChartStackedBarXAccessor,
} from '@/utils/Components/Chart/stacked-bar'
import {
  buildHorizontalStackedBarTooltipTriggers,
  buildStackedBarDefaultTooltip,
  type StackedBarCrosshairTemplate,
} from '@/utils/Components/Chart/stacked-bar-tooltip'
import { buildChartTooltipVisBind } from '@/utils/Components/Chart/tooltip'
import {
  chartLegendPlacementClasses,
  chartLegendCVA,
  chartPaletteClasses,
  chartThemeClasses,
  chartTooltipThemeClasses,
} from '@/utils/Components/Chart/variants'

import type {
  ChartAxesConfig,
  ChartAxisProps,
  ChartCrosshairProps,
  ChartLegendSeries,
  ChartShellProps,
  ChartXYContainerProps,
  UIChartStackedBarSlots,
} from '@/utils/Components/Chart/context'

interface ChartStackedBarProps<T extends Record<string, unknown> = Record<string, unknown>>
  extends ChartShellProps, ChartStackedBarVisPassthrough<T> {
  data?: T[]
  /** Numeric or categorical x accessor; string labels are mapped to category indices for plotting. */
  x?: ChartStackedBarXAccessor<T>
  y?: NumericAccessor<T>[]
  series?: ChartLegendSeries[]
  axis?: ChartAxesConfig<T>
  crosshair?: ChartCrosshairProps<T>
  ui?: Partial<UIChartStackedBarSlots>
  /** XY container passthrough (margin, domain, scale, …). `data` / `height` / `width` stay top-level. */
  container?: Omit<ChartXYContainerProps<T>, 'data' | 'ui'>
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ChartStackedBarProps<T>>(), {
  ariaLabel: undefined,
  axis: () => ({
    variant: 'dashed',
    x: { gridLine: true, show: true },
    y: { gridLine: true, show: true },
  }),
  container: undefined,
  crosshair: undefined,
  data: () => [],
  height: 450,
  intent: () => ({ axis: 'neutral', data: 'multicolor' }),
  legend: undefined,
  series: undefined,
  size: 'md',
  tooltip: undefined,
  ui: () => ({}),
  valueFormatter: undefined,
  width: undefined,
  x: undefined,
  y: undefined,
})

const { t, te } = useI18n()

const stackedBarVisPassthrough = computed(() => pickChartStackedBarVisProps(props))

const axisYConfig = computed((): ChartAxisProps<T> => ({
  show: true,
  ...props.axis?.y,
}))

const fallbackSeriesLabel = (index: number): string =>
  te('chart.series') ? t('chart.series', { index: index + 1 }) : `Series ${index + 1}`

const resolvedSeries = computed((): ChartLegendSeries[] => {
  if (props.series?.length) {
    return props.series
  }
  const count = props.y?.length ?? 0
  return Array.from({ length: count }, (_, index) => ({
    key: `series-${index}`,
    label: fallbackSeriesLabel(index),
  }))
})

const xAccessor = computed((): ChartStackedBarXAccessor<T> | undefined => props.x)

const xAxisModel = computed(() => buildStackedBarXAxisModel(props.data ?? [], xAccessor.value))

const plotXAccessor = computed((): NumericAccessor<T> | undefined =>
  xAccessor.value === undefined || xAccessor.value === null ? undefined : xAxisModel.value.plotX,
)

const axisXConfig = computed((): ChartAxisProps<T> => {
  const base: ChartAxisProps<T> = {
    show: true,
    ...props.axis?.x,
  }
  const model = xAxisModel.value
  if (!model.categorical) {
    return base
  }
  return {
    tickTextHideOverlapping: true,
    ...base,
    tickFormat: base.tickFormat ?? model.tickFormat,
    tickValues: base.tickValues ?? model.tickValues,
  }
})

const yAccessors = computed((): NumericAccessor<T>[] => {
  if (props.y?.length) {
    return props.y
  }
  return resolvedSeries.value.map((seriesItem) => (datum: T) => {
    const raw = datum[seriesItem.key]
    return typeof raw === 'number' ? raw : Number(raw) || 0
  })
})

const tooltipSeries = computed((): ChartLegendSeries[] =>
  yAccessors.value.map(
    (_, index) =>
      resolvedSeries.value[index] ?? {
        key: `series-${index}`,
        label: fallbackSeriesLabel(index),
      },
  ),
)

const isChartReady = computed(
  () => props.data?.length > 0 && yAccessors.value.length > 0 && plotXAccessor.value !== undefined,
)

const barColor = computed((): ColorAccessor<T> | string[] | undefined => {
  const passthroughColor = stackedBarVisPassthrough.value.color
  if (passthroughColor !== undefined && passthroughColor !== null) {
    return passthroughColor
  }
  if (resolvedSeries.value.length === 0) {
    return undefined
  }
  return tooltipSeries.value.map((seriesItem, index) => chartSeriesColor(index, seriesItem.color))
})

const showLegendResolved = computed(() => props.legend?.show ?? false)

const legendPlacement = computed(() => props.legend?.placement ?? 'top-center')

const showCrosshairResolved = computed(() => props.crosshair?.show ?? true)

const showTooltipResolved = computed(() => props.tooltip?.show ?? true)

const defaultAriaLabel = computed(() => {
  if (te('chart.stackedBarLabel')) return t('chart.stackedBarLabel')
  return 'Stacked bar chart'
})

const resolvedAriaLabel = computed(() => {
  if (props.ariaLabel === null) return undefined
  return props.ariaLabel ?? defaultAriaLabel.value
})

const tooltipThemeClass = computed(() =>
  cn(
    chartTooltipThemeClasses({
      intent: typeof props.intent === 'object' ? props.intent.axis : props.intent,
      size: props.size,
    }),
    chartPaletteClasses(typeof props.intent === 'object' ? props.intent.data : props.intent),
  ),
)

const chartFrameClass = computed(() => {
  const { side } = parseChartLegendPlacement(legendPlacement.value)
  const isVertical = side === 'left' || side === 'right'
  return isVertical ? 'min-w-0 flex-1 overflow-hidden' : 'w-full min-w-0 overflow-hidden'
})

const themeClass = computed(() =>
  chartThemeClasses({
    axisVariant: props.axis?.variant,
    intent: typeof props.intent === 'object' ? props.intent.axis : props.intent,
    size: props.size,
  }),
)

const layoutClasses = computed(() =>
  chartLegendPlacementClasses({
    intent: typeof props.intent === 'object' ? props.intent.data : props.intent,
    placement: legendPlacement.value,
    size: props.size,
  }),
)

const rootClass = computed(() => cn(layoutClasses.value.root, themeClass.value, props.ui?.root))

const legendUi = computed(() => props.legend?.ui)

const containerUiClass = computed(() => cn('size-full', props.ui?.chart))

const chartFrameStyle = computed(() =>
  props.height === null ? undefined : { height: `${props.height}px` },
)

const stackedBarOrientation = computed(
  () => stackedBarVisPassthrough.value.orientation ?? Orientation.Vertical,
)

const isHorizontalStackedBar = computed(
  () => stackedBarOrientation.value === Orientation.Horizontal,
)

const showCrosshairOnChart = computed(
  () => showCrosshairResolved.value && !isHorizontalStackedBar.value,
)

const visStackedBarBind = computed((): StackedBarConfigInterface<T> =>
  buildChartStackedBarVisBind({
    color: barColor.value,
    passthrough: {
      ...stackedBarVisPassthrough.value,
      orientation: stackedBarOrientation.value,
    },
    x: plotXAccessor.value!,
    y: yAccessors.value,
  }),
)

function formatValue(value: number, seriesItem: ChartLegendSeries): string {
  if (props.valueFormatter) {
    return props.valueFormatter(value, seriesItem)
  }
  return String(value)
}

const stackedBarTooltipTemplate = computed((): StackedBarCrosshairTemplate<T> => {
  if (props.crosshair?.template) {
    return props.crosshair.template
  }
  return (datum, _x, data) =>
    buildStackedBarDefaultTooltip({
      dataIndex: Math.max(0, data.indexOf(datum)),
      datum,
      formatValue,
      series: tooltipSeries.value,
      xAccessor: xAccessor.value!,
      yAccessors: yAccessors.value,
    })
})

const chartCrosshairProps = computed(() => ({
  show: showCrosshairOnChart.value,
  ui: props.crosshair?.ui,
  ...buildChartCrosshairVisBind({
    ...props.crosshair,
    // Required when yStacked is set: Unovis treats any configured accessor as explicit and
    // skips XYContainer fallback x (see Crosshair.accessors getter + hasConfig).
    template: props.crosshair?.template ?? stackedBarTooltipTemplate.value,
    x: props.crosshair?.x ?? plotXAccessor.value,
    yStacked: props.crosshair?.yStacked ?? yAccessors.value,
  }),
}))

const chartTooltipProps = computed(() => {
  const horizontalTriggers =
    isHorizontalStackedBar.value && showTooltipResolved.value
      ? buildHorizontalStackedBarTooltipTriggers(stackedBarTooltipTemplate.value, {
          data: props.data ?? [],
          xAccessor: xAccessor.value!,
        })
      : undefined

  const container =
    props.tooltip?.container ?? (typeof document === 'undefined' ? undefined : document.body)

  return {
    show: showTooltipResolved.value,
    ui: props.tooltip?.ui,
    ...buildChartTooltipVisBind({
      ...props.tooltip,
      className: cn(tooltipThemeClass.value, props.tooltip?.className),
      container,
      followCursor: props.tooltip?.followCursor ?? isHorizontalStackedBar.value,
      horizontalPlacement: props.tooltip?.horizontalPlacement ?? Position.Center,
      triggers: props.tooltip?.triggers ?? horizontalTriggers,
      verticalShift: props.tooltip?.verticalShift ?? 0,
    }),
  }
})

const tableRows = computed(() => {
  if (!isChartReady.value) return []
  const data = props.data ?? []
  return data.map((datum, index) => ({
    values: yAccessors.value.map((accessor, yIndex) => {
      const seriesItem = tooltipSeries.value[yIndex]!
      return formatValue(resolveStackedBarAccessorValue(accessor, datum, index), seriesItem)
    }),
    x: String(resolveStackedBarXLabel(datum, xAccessor.value!, index)),
  }))
})

const tableLabelHeader = computed(() =>
  te('chart.table.label') ? t('chart.table.label') : 'Category',
)
</script>

<template>
  <div :class="rootClass">
    <UIChartLegend
      :series="resolvedSeries"
      :placement="legendPlacement"
      :size
      :show="showLegendResolved"
      :ui="legendUi"
    />

    <slot name="legend" :series="resolvedSeries" />

    <div v-if="isChartReady" :class="chartFrameClass" :style="chartFrameStyle">
      <UIChartXYContainer
        :data
        :height
        :width
        :aria-label="resolvedAriaLabel"
        tabindex="0"
        :ui="{ root: containerUiClass }"
        v-bind="props.container"
      >
        <VisStackedBar :orientation="stackedBarOrientation" v-bind="visStackedBarBind" />
        <UIChartCrosshair v-bind="chartCrosshairProps" />
        <UIChartTooltip v-bind="chartTooltipProps" />
        <UIChartAxis type="x" v-bind="axisXConfig" />
        <UIChartAxis type="y" v-bind="axisYConfig" />
      </UIChartXYContainer>
      <div class="sr-only" data-chart-table>
        <table>
          <caption>
            {{
              resolvedAriaLabel
            }}
          </caption>
          <thead>
            <tr>
              <th scope="col">{{ tableLabelHeader }}</th>
              <th v-for="seriesItem in tooltipSeries" :key="seriesItem.key" scope="col">
                {{ seriesItem.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in tableRows" :key="index">
              <th scope="row">{{ row.x }}</th>
              <td v-for="(value, valueIndex) in row.values" :key="valueIndex">{{ value }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div
      v-else
      class="flex w-full items-center justify-center overflow-hidden border border-neutral-border-subtle bg-neutral-surface-subtle px-4 text-center text-neutral-text-subtle"
      :class="chartLegendCVA({ size: props.size })"
      :style="chartFrameStyle"
      role="status"
    >
      <p class="max-w-full">
        <i18n-t keypath="chart.empty.stackedBar" scope="global" tag="span">
          <template #data><code class="font-mono">data</code></template>
          <template #x><code class="font-mono">x</code></template>
          <template #series><code class="font-mono">series</code></template>
          <template #y><code class="font-mono">y</code></template>
        </i18n-t>
      </p>
    </div>
  </div>
</template>
