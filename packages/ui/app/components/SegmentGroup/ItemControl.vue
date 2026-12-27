<script setup lang="ts">
import { SegmentGroup as ArkSegmentGroup } from '@ark-ui/vue/segment-group'

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const arkAttrs = computed(() => splitArkAttrs(attrs))
const itemControlClass = computed(() =>
  cn('flex items-center justify-center', arkAttrs.value.class as string),
)
</script>

<template>
  <ArkSegmentGroup.ItemControl v-bind="arkAttrs" :class="itemControlClass">
    <slot />
  </ArkSegmentGroup.ItemControl>
</template>
