<script setup lang="ts">
import {
  TreeView as ArkTreeView,
  type TreeViewNodeCheckboxIndicatorBaseProps,
} from '@ark-ui/vue/tree-view'

import { treeNodeCheckboxIndicatorCVA } from '~/utils/Components/Form/checkbox-variants'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface UITreeViewNodeCheckboxIndicatorSlots {
  root?: ClassValue
}

export interface TreeViewNodeCheckboxIndicatorProps extends TreeViewNodeCheckboxIndicatorBaseProps {
  ui?: Partial<UITreeViewNodeCheckboxIndicatorSlots>
}

const props = withDefaults(defineProps<TreeViewNodeCheckboxIndicatorProps>(), {
  ui: undefined,
})

const attrs = useAttrs()
const indicatorAttrs = computed(() => {
  const { class: _class, asChild: _asChild, ...rest } = attrs
  return rest
})
const indicatorClass = computed(() =>
  cn(treeNodeCheckboxIndicatorCVA(), attrs.class as ClassValue, props.ui?.root),
)
</script>

<template>
  <ArkTreeView.NodeCheckboxIndicator>
    <span v-bind="indicatorAttrs" :class="indicatorClass">
      <slot>
        <Icon name="tabler:check" class="size-3 shrink-0" />
      </slot>
    </span>
    <template #indeterminate>
      <span v-bind="indicatorAttrs" :class="indicatorClass">
        <slot name="indeterminate">
          <Icon name="tabler:minus" class="size-3 shrink-0" />
        </slot>
      </span>
    </template>
    <template #fallback>
      <span v-bind="indicatorAttrs" :class="indicatorClass">
        <slot name="fallback" />
      </span>
    </template>
  </ArkTreeView.NodeCheckboxIndicator>
</template>
