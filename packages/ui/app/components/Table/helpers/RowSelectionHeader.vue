<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import type { CheckboxCheckedState } from '@ark-ui/vue/checkbox'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  checked: boolean | 'indeterminate'
  toggleSelected: (value: boolean | 'indeterminate') => void
}>()

const { t, te } = useI18n()
const selectAllLabel = computed(() =>
  te('table.selectAllRows') ? t('table.selectAllRows') : 'Select all rows on this page',
)

const checkedModel = computed({
  get: (): CheckboxCheckedState =>
    props.checked === 'indeterminate' ? 'indeterminate' : props.checked,
  set: (value) => {
    props.toggleSelected(value)
  },
})
</script>

<template>
  <div class="inline-flex" @click.stop>
    <UIFormCheckbox v-model="checkedModel" control-only :aria-label="selectAllLabel" />
  </div>
</template>
