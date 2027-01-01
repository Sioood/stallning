<script setup lang="ts">
import type { FieldProps } from '~ui/app/components/Form/Field.vue'
import type { FormControlShellProps } from '~ui/app/components/Form/FormControlShell.vue'

import {
  buildTreeViewCheckedState,
  emptyTreeViewCheckedState,
  type TreeViewCheckedState,
} from '~/utils/Components/TreeView/checked-state'
import {
  createTreeViewCollection,
  getTreeViewRootChildren,
} from '~/utils/Components/TreeView/collection'

import type { TreeViewCheckedChangeDetails, UseTreeViewContext } from '@ark-ui/vue/tree-view'
import type { ClassValue } from 'vue'
import type {
  TreeViewIntent,
  TreeViewItem,
  TreeViewSize,
} from '~/utils/Components/TreeView/context'

defineOptions({ inheritAttrs: false })

export type { TreeViewCheckedState } from '~/utils/Components/TreeView/checked-state'
export type { TreeViewItem } from '~/utils/Components/TreeView/context'

export interface UIFormTreeViewSlots {
  root?: ClassValue
  tree?: ClassValue
  node?: ClassValue
}

export interface FormTreeViewProps extends Omit<FieldProps, 'ui'> {
  items: TreeViewItem[]
  intent?: TreeViewIntent
  size?: TreeViewSize
  selectionMode?: 'multiple' | 'single'
  ui?: Partial<UIFormTreeViewSlots>
}

const modelValue = defineModel<TreeViewCheckedState>({
  default: () => emptyTreeViewCheckedState(),
})

const props = withDefaults(defineProps<FormTreeViewProps>(), {
  error: undefined,
  helperText: undefined,
  intent: 'primary',
  label: undefined,
  selectionMode: 'multiple',
  size: 'md',
  ui: undefined,
})

const attrs = useAttrs()
const uid = useId()
const treeContext = ref<UseTreeViewContext<TreeViewItem> | null>(null)

const labelId = computed(() => props.ids?.label ?? `tree:${uid}:label`)
const treeIds = computed(() => ({ ...props.ids, label: labelId.value }))
// The field label is rendered as text when `FormField` renders it (`label` or `required`).
const hasFieldLabel = computed(() => Boolean(props.label || props.required))

const collection = computed(() => createTreeViewCollection(props.items))
const rootChildren = computed(() => getTreeViewRootChildren(collection.value))

const checkedIds = computed({
  get: () => modelValue.value.value,
  set: (next: string[]) => {
    modelValue.value = buildTreeViewCheckedState(next, treeContext.value?.getCheckedMap())
  },
})

const shellProps = computed<FormControlShellProps>(() => ({
  disabled: props.disabled,
  error: props.error,
  helperText: props.helperText,
  ids: { label: labelId.value },
  intent: props.intent,
  invalid: props.invalid || String(props.error ?? '').length > 0,
  label: props.label,
  // The tree is a group of checkbox nodes; the tree label names the group, not one control.
  labelAssociatesControl: false,
  readOnly: props.readOnly,
  required: props.required,
  size: props.size,
  ui: {
    shell: cn('border-0 bg-transparent p-0 shadow-none', props.ui?.root),
  },
}))

const rootPassthrough = computed(() => {
  const {
    error: _error,
    helperText: _helperText,
    ids: _ids,
    items: _items,
    label: _label,
    ui: _ui,
    ...rest
  } = props
  return rest
})

function handleCheckedChange(details: TreeViewCheckedChangeDetails) {
  modelValue.value = buildTreeViewCheckedState(
    details.checkedValue,
    treeContext.value?.getCheckedMap(),
  )
}

function handleContextReady(context: UseTreeViewContext<TreeViewItem>) {
  treeContext.value = context
}
</script>

<template>
  <UIFormControlShell v-bind="shellProps">
    <UITreeViewRoot
      v-bind="{ ...rootPassthrough, ...attrs }"
      v-model:checked-value="checkedIds"
      mode="checkbox"
      :collection="collection"
      :ids="treeIds"
      :selection-mode="selectionMode"
      :translations="props.label === undefined ? undefined : { treeLabel: props.label }"
      :invalid="shellProps.invalid"
      :ui="{ root: cn('max-w-none', ui?.tree) }"
      @checked-change="handleCheckedChange"
    >
      <UITreeViewTree :aria-labelledby="hasFieldLabel ? labelId : undefined">
        <UITreeViewContext v-slot="ctx">
          <UITreeViewContextBridge :context="ctx" @ready="handleContextReady" />
        </UITreeViewContext>

        <UITreeViewNode
          v-for="(item, index) in rootChildren"
          :key="item.id"
          :node="item"
          :index-path="[index]"
          mode="checkbox"
          :class="ui?.node"
        />
      </UITreeViewTree>
    </UITreeViewRoot>
  </UIFormControlShell>
</template>
