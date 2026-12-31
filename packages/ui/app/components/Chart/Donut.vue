<script setup lang="ts" generic="T">
import {
  type ColorAccessor,
  type DonutConfigInterface,
  type NumericAccessor,
  type StringAccessor,
} from '@unovis/ts'
import { VisDonut } from '@unovis/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import {
  buildChartDonutVisBind,
  pickChartDonutVisProps,
  type ChartDonutVisPassthrough,
} from '@/utils/Components/Chart/donut'
import {
  resolveDonutLegendSeries,
  resolveDonutNumericValue,
} from '@/utils/Components/Chart/donut-legend'
import {
  buildDonutDefaultTooltip,
  buildDonutTooltipTriggers,
  type DonutTooltipTemplate,
} from '@/utils/Components/Chart/donut-tooltip'
import { parseChartLegendPlacement } from '@/utils/Components/Chart/legend-placement'
import { chartSeriesColor } from '@/utils/Components/Chart/palette'
import { buildChartTooltipVisBind } from '@/utils/Components/Chart/tooltip'
import {
  chartDonutThemeClasses,
  chartLegendCVA,
  chartLegendPlacementClasses,
  chartPaletteClasses,
  chartTooltipThemeClasses,
} from '@/utils/Components/Chart/variants'

import type {
  ChartIntent,
  ChartLegendSeries,
  ChartShellProps,
  ChartSingleContainerProps,
  UIChartDonutSlots,
} from '@/utils/Components/Chart/context'

interface ChartDonutProps extends Omit<ChartShellProps, 'intent'>, ChartDonutVisPassthrough<T> {
  data?: T[]
  /** Required in app code; Storybook demos supply sample series when omitted. */
  value?: NumericAccessor<T>
  label?: StringAccessor<T>
  series?: ChartLegendSeries[]
  intent?: ChartIntent | { data: ChartIntent }
  tooltipTemplate?: DonutTooltipTemplate<T>
  ui?: Partial<UIChartDonutSlots>
  /** Single container passthrough (margin, padding, sizing, …). `data` / `height` / `width` stay top-level. */
  container?: Omit<ChartSingleContainerProps<T>, 'data' | 'ui'>
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ChartDonutProps>(), {
  ariaLabel: undefined,
  container: undefined,
  data: () => [],
  height: 300,
  intent: () => ({ data: 'multicolor' }),
  label: undefined,
  legend: undefined,
  series: undefined,
  size: 'md',
  tooltip: undefined,
  tooltipTemplate: undefined,
  ui: () => ({}),
  value: undefined,
  valueFormatter: undefined,
  width: undefined,
})

const { t, te } = useI18n()

const donutVisPassthrough = computed(() => pickChartDonutVisProps(props))

const valueAccessor = computed((): NumericAccessor<T> | undefined => props.value)

const isChartReady = computed(
  () => (props.data?.length ?? 0) > 0 && valueAccessor.value !== undefined,
)

const resolvedSeries = computed((): ChartLegendSeries[] =>
  resolveDonutLegendSeries({
    color: donutVisPassthrough.value.color,
    data: props.data ?? [],
    label: props.label,
    series: props.series,
  }),
)

const barColor = computed((): ColorAccessor<T> | undefined => {
  const passthroughColor = donutVisPassthrough.value.color
  if (passthroughColor !== undefined && passthroughColor !== null) {
    return passthroughColor
  }
  if (resolvedSeries.value.length === 0) {
    return undefined
  }
  return resolvedSeries.value.map((seriesItem, index) => chartSeriesColor(index, seriesItem.color))
})

const showLegendResolved = computed(() => props.legend?.show ?? false)

const legendPlacement = computed(() => props.legend?.placement ?? 'top-center')

const showTooltipResolved = computed(() => props.tooltip?.show ?? true)

const chartIntent = computed((): ChartIntent =>
  typeof props.intent === 'object' ? props.intent.data : props.intent,
)

const defaultAriaLabel = computed(() => {
  if (te('chart.donutLabel')) return t('chart.donutLabel')
  return 'Donut chart'
})

const resolvedAriaLabel = computed(() => {
  if (props.ariaLabel === null) return undefined
  return props.ariaLabel ?? defaultAriaLabel.value
})

const tooltipThemeClass = computed(() =>
  cn(
    chartTooltipThemeClasses({ intent: chartIntent.value, size: props.size }),
    chartPaletteClasses(chartIntent.value),
  ),
)

const themeClass = computed(() =>
  chartDonutThemeClasses({
    intent: chartIntent.value,
    size: props.size,
  }),
)

const layoutClasses = computed(() =>
  chartLegendPlacementClasses({
    intent: chartIntent.value,
    placement: legendPlacement.value,
    size: props.size,
  }),
)

const rootClass = computed(() => cn(layoutClasses.value.root, themeClass.value, props.ui?.root))

const legendUi = computed(() => props.legend?.ui)

const containerUiClass = computed(() => cn('size-full', props.ui?.chart))

const chartFrameClass = computed(() => {
  const { side } = parseChartLegendPlacement(legendPlacement.value)
  const isVertical = side === 'left' || side === 'right'
  return isVertical ? 'min-w-0 flex-1 overflow-hidden' : 'w-full min-w-0 overflow-hidden'
})

const chartFrameStyle = computed(() =>
  props.height === null ? undefined : { height: `${props.height}px` },
)

const visDonutBind = computed((): DonutConfigInterface<T> =>
  buildChartDonutVisBind({
    color: barColor.value,
    passthrough: donutVisPassthrough.value,
    value: valueAccessor.value!,
  }),
)

function formatValue(value: number, seriesItem: ChartLegendSeries): string {
  if (props.valueFormatter) {
    return props.valueFormatter(value, seriesItem)
  }
  return String(value)
}

const donutTooltipTemplate = computed((): DonutTooltipTemplate<T> => {
  if (props.tooltipTemplate) {
    return props.tooltipTemplate
  }
  return (datum, index, data) =>
    buildDonutDefaultTooltip({
      data,
      datum,
      formatValue,
      index,
      series: resolvedSeries.value,
      valueAccessor: valueAccessor.value!,
    })
})

const tableRows = computed(() => {
  if (!isChartReady.value) return []
  const data = props.data ?? []
  return data.map((datum, index) => {
    const seriesItem = resolvedSeries.value[index] ?? {
      key: String(index),
      label: `Item ${index + 1}`,
    }
    return {
      label: seriesItem.label,
      value: formatValue(resolveDonutNumericValue(datum, index, valueAccessor.value!), seriesItem),
    }
  })
})

const tableLabelHeader = computed(() =>
  te('chart.table.label') ? t('chart.table.label') : 'Category',
)
const tableValueHeader = computed(() =>
  te('chart.table.value') ? t('chart.table.value') : 'Value',
)

const chartTooltipProps = computed(() => {
  const data = props.data ?? []
  const defaultTriggers = showTooltipResolved.value
    ? buildDonutTooltipTriggers(donutTooltipTemplate.value, data)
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
      triggers: props.tooltip?.triggers ?? defaultTriggers,
    }),
  }
})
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
      <UIChartSingleContainer
        :data
        :height
        :width
        :aria-label="resolvedAriaLabel"
        tabindex="0"
        :ui="{ root: containerUiClass }"
        v-bind="props.container"
      >
        <VisDonut v-bind="visDonutBind" />
        <UIChartTooltip v-bind="chartTooltipProps" />
      </UIChartSingleContainer>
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
              <th scope="col">{{ tableValueHeader }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in tableRows" :key="index">
              <th scope="row">{{ row.label }}</th>
              <td>{{ row.value }}</td>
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
        <i18n-t keypath="chart.empty.donut" scope="global" tag="span">
          <template #data><code class="font-mono">data</code></template>
          <template #value><code class="font-mono">value</code></template>
        </i18n-t>
      </p>
    </div>
  </div>
</template>
