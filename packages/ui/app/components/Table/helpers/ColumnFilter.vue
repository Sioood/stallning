<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import type { Column } from '@tanstack/vue-table'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    column?: Column<unknown, unknown>
    columnId?: string
    placeholder?: string
    debounce?: number
  }>(),
  {
    column: undefined,
    columnId: undefined,
    debounce: 300,
    placeholder: undefined,
  },
)

const { table } = useTableContext()
const { t, te } = useI18n()
const resolvedPlaceholder = computed(() => {
  if (props.placeholder) return props.placeholder
  return te('table.filter') ? t('table.filter') : 'Filter…'
})
const resolvedColumn = computed(() => {
  if (props.column) return props.column
  if (props.columnId) return table.value.getColumn(props.columnId) ?? undefined
  return undefined
})
const filterLabel = computed(() => {
  const column = resolvedColumn.value?.id ?? props.columnId ?? 'column'
  return te('table.filterColumn') ? t('table.filterColumn', { column }) : `Filter ${column}`
})

const filter = ref(String(resolvedColumn.value?.getFilterValue() ?? ''))
const debouncedFilter = refDebounced(filter, props.debounce)

watch(resolvedColumn, (column) => {
  filter.value = String(column?.getFilterValue() ?? '')
})

watch(debouncedFilter, (value) => {
  resolvedColumn.value?.setFilterValue(value)
})

watch(
  () => resolvedColumn.value?.getFilterValue(),
  (value) => {
    const next = String(value ?? '')
    if (next !== filter.value) filter.value = next
  },
)
</script>

<template>
  <UIFormInput
    v-model="filter"
    type="search"
    :placeholder="resolvedPlaceholder"
    :disabled="!resolvedColumn"
    :aria-label="filterLabel"
  />
</template>
