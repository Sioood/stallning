<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  rowId: string
}>()

const { table } = useTableContext()
const { t, te } = useI18n()
const expandLabel = computed(() =>
  te('table.toggleRowExpansion') ? t('table.toggleRowExpansion') : 'Toggle row expansion',
)

const row = computed(() => table.value.getRow(props.rowId, true))
const expanded = computed(() => row.value?.getIsExpanded() ?? false)
const canExpand = computed(() => row.value?.getCanExpand() ?? false)

function toggleExpanded() {
  row.value?.toggleExpanded()
}
</script>

<template>
  <div class="inline-flex" @click.stop>
    <UIButton
      intent="neutral"
      size="sm"
      variant="ghost"
      :class="!canExpand ? 'invisible' : ''"
      :leading-icon="expanded ? 'tabler:minus' : 'tabler:plus'"
      :aria-label="expandLabel"
      @click="toggleExpanded"
    />
  </div>
</template>
