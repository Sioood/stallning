<script setup lang="ts">
import { SegmentGroup as ArkSegmentGroup } from '@ark-ui/vue/segment-group'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface UISegmentGroupItemTextSlots {
  root?: ClassValue
}

const props = withDefaults(defineProps<{ ui?: Partial<UISegmentGroupItemTextSlots> }>(), {
  ui: undefined,
})

const attrs = useAttrs()
const arkAttrs = computed(() => splitArkAttrs(attrs))
const itemTextClass = computed(() => cn(arkAttrs.value.class as ClassValue, props.ui?.root))
</script>

<template>
  <ArkSegmentGroup.ItemText v-bind="arkAttrs" :class="itemTextClass">
    <slot />
  </ArkSegmentGroup.ItemText>
</template>
