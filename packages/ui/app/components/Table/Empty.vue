<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { trackTableState } from '~/utils/Components/Table/context'
import { tableEmptyCVA } from '~/utils/Components/Table/variants'

defineOptions({ inheritAttrs: false })

const { table, emptyText, size, intent, ui, loading } = useTableContext()
const { t, te } = useI18n()
const isEmpty = computed(() => {
  trackTableState(table.value)
  return !loading.value && !table.value.getRowModel().rows.length
})
const resolvedEmptyText = computed(() => {
  const text = emptyText.value
  if (text) return te(text) ? t(text) : text
  return te('table.empty') ? t('table.empty') : 'No data'
})
</script>

<template>
  <div v-if="isEmpty" :class="cn(tableEmptyCVA({ intent, size }), ui?.empty)" role="status">
    <slot>{{ resolvedEmptyText }}</slot>
  </div>
</template>
