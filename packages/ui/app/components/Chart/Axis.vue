<script setup lang="ts" generic="T extends Record<string, unknown> = Record<string, unknown>">
import { VisAxis } from '@unovis/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { buildChartAxisVisBind } from '@/utils/Components/Chart/axis'

import type { ChartAxisProps, ChartAxisType } from '@/utils/Components/Chart/context'
import type { AxisConfigInterface } from '@unovis/ts'

export type {
  ChartAxisProps,
  ChartAxisType,
  UIChartAxisSlots,
} from '@/utils/Components/Chart/context'

export interface ChartAxisComponentProps<
  T extends Record<string, unknown> = Record<string, unknown>,
> extends ChartAxisProps<T> {
  type: ChartAxisType
}

const props = withDefaults(defineProps<ChartAxisComponentProps<T>>(), {
  show: true,
  ui: undefined,
})

const visAxisBind = computed((): AxisConfigInterface<T> => buildChartAxisVisBind(props, props.type))

const { t, te } = useI18n()

const axisAriaLabel = computed(() => {
  if (typeof props.label === 'string' && props.label.length > 0) return props.label
  const key = props.type === 'x' ? 'chart.axisX' : 'chart.axisY'
  if (te(key)) return t(key)
  return te('chart.axis') ? t('chart.axis') : `Chart ${props.type} axis`
})
</script>

<template>
  <VisAxis
    v-if="props.show"
    v-bind="visAxisBind"
    role="img"
    :aria-label="axisAriaLabel"
    :class="cn(props.ui?.root)"
  />
</template>
