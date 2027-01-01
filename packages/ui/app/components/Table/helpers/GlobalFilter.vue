<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    placeholder?: string
    debounce?: number
  }>(),
  {
    debounce: 300,
    placeholder: undefined,
  },
)

const { table } = useTableContext()
const { t, te } = useI18n()
const resolvedPlaceholder = computed(() => {
  if (props.placeholder) return props.placeholder
  return te('table.searchPlaceholder') ? t('table.searchPlaceholder') : 'Search…'
})
const filterLabel = computed(() =>
  te('table.globalFilter') ? t('table.globalFilter') : 'Global table filter',
)

const filter = ref(String(table.value.getState().globalFilter ?? ''))
const debouncedFilter = refDebounced(filter, props.debounce)

watch(debouncedFilter, (value) => {
  table.value.setGlobalFilter(value)
})

watch(
  () => table.value.getState().globalFilter,
  (value) => {
    const next = String(value ?? '')
    if (next !== filter.value) filter.value = next
  },
  { flush: 'sync' },
)
</script>

<template>
  <UIFormInput
    v-model="filter"
    type="search"
    :placeholder="resolvedPlaceholder"
    :aria-label="filterLabel"
  />
</template>
