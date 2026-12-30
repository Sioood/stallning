<script setup lang="ts">
import { TreeView as ArkTreeView, type TreeViewNodeCheckboxBaseProps } from '@ark-ui/vue/tree-view'

import { treeNodeCheckboxCVA } from '~/utils/Components/Form/checkbox-variants'
import {
  treeViewChromeKey,
  type TreeViewIntent,
  type TreeViewSize,
} from '~/utils/Components/TreeView/context'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface UITreeViewNodeCheckboxSlots {
  root?: ClassValue
}

export interface TreeViewNodeCheckboxProps extends TreeViewNodeCheckboxBaseProps {
  disabled?: boolean
  intent?: TreeViewIntent
  size?: TreeViewSize
  ui?: Partial<UITreeViewNodeCheckboxSlots>
}

const props = withDefaults(defineProps<TreeViewNodeCheckboxProps>(), {
  disabled: undefined,
  intent: undefined,
  size: undefined,
  ui: undefined,
})

const attrs = useAttrs()
const chrome = inject(treeViewChromeKey, null)

const intent = computed<TreeViewIntent>(() => props.intent ?? chrome?.intent.value ?? 'primary')
const size = computed<TreeViewSize>(() => props.size ?? chrome?.size.value ?? 'md')
const invalid = computed(() => Boolean(chrome?.invalid.value ?? false))
const disabled = computed(() => props.disabled ?? false)

const checkboxProps = computed(() => pick(props, ['asChild']))

// Ark sets `tabindex="-1"` on the checkbox; inside the branch trigger/control button that
// makes the checkbox a focusable interactive descendant and triggers nested-interactive.
// The tree item/control is the focus target; the checkbox stays pointer-operable.
const checkboxAttrs = computed(() => ({ ...attrs, tabindex: undefined }))
</script>

<template>
  <ArkTreeView.NodeCheckbox
    v-bind="{ ...checkboxProps, ...checkboxAttrs }"
    :class="cn(treeNodeCheckboxCVA({ intent, size, disabled, invalid }), ui?.root)"
  >
    <slot />
  </ArkTreeView.NodeCheckbox>
</template>
