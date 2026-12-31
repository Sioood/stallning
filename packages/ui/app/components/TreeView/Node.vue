<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import {
  treeViewChromeKey,
  type TreeViewItem,
  type TreeViewMode,
} from '~/utils/Components/TreeView/context'

defineOptions({ inheritAttrs: false })

export interface TreeViewNodeProps {
  node: TreeViewItem
  indexPath: number[]
  mode?: TreeViewMode
}

const props = withDefaults(defineProps<TreeViewNodeProps>(), {
  mode: undefined,
})

const attrs = useAttrs()
const chrome = inject(treeViewChromeKey, null)
const { t, te } = useI18n()

const resolvedMode = computed<TreeViewMode>(() => props.mode ?? chrome?.mode.value ?? 'normal')
const isCheckboxMode = computed(() => resolvedMode.value === 'checkbox')
const hasChildren = computed(() => (props.node.children?.length ?? 0) > 0)

function branchToggleLabel(expanded: boolean, label: string) {
  const key = expanded ? 'treeView.collapse' : 'treeView.expand'
  if (te(key)) return t(key, { label })
  return expanded ? `Collapse ${label}` : `Expand ${label}`
}

function nodeCheckboxLabel(label: string) {
  return te('treeView.toggle') ? t('treeView.toggle', { label }) : `Toggle ${label}`
}
</script>

<template>
  <UITreeViewNodeProvider :node="node" :index-path="indexPath">
    <UITreeViewNodeContext v-slot="nodeState">
      <UITreeViewBranch v-if="hasChildren" :aria-label="node.label">
        <UITreeViewBranchControl :aria-label="node.label">
          <UITreeViewNodeCheckbox
            v-if="isCheckboxMode"
            :disabled="nodeState.disabled"
            :aria-label="nodeCheckboxLabel(node.label)"
          >
            <UITreeViewNodeCheckboxIndicator />
          </UITreeViewNodeCheckbox>

          <UITreeViewBranchTrigger
            v-if="!isCheckboxMode"
            :aria-label="branchToggleLabel(nodeState.expanded, node.label)"
          >
            <UITreeViewBranchIndicator />
          </UITreeViewBranchTrigger>

          <UITreeViewBranchText>
            <Icon
              v-if="!isCheckboxMode"
              :name="nodeState.expanded ? 'tabler:folder-open' : 'tabler:folder'"
              class="size-4 shrink-0"
            />
            {{ node.label }}
          </UITreeViewBranchText>

          <UITreeViewBranchTrigger
            v-if="isCheckboxMode"
            class="ms-auto"
            :aria-label="branchToggleLabel(nodeState.expanded, node.label)"
          >
            <UITreeViewBranchIndicator />
          </UITreeViewBranchTrigger>

          <UITreeViewNodeRenameInput v-if="nodeState.renaming" />
        </UITreeViewBranchControl>

        <UITreeViewBranchContent>
          <UITreeViewBranchIndentGuide />
          <UITreeViewNode
            v-for="(child, childIndex) in node.children"
            :key="child.id"
            :node="child"
            :index-path="[...indexPath, childIndex]"
            :mode="resolvedMode"
          />
        </UITreeViewBranchContent>
      </UITreeViewBranch>

      <UITreeViewItem v-else-if="node.href" :aria-label="node.label" as-child>
        <NuxtLink :to="node.href" v-bind="attrs">
          <UITreeViewNodeCheckbox
            v-if="isCheckboxMode"
            :disabled="nodeState.disabled"
            :aria-label="nodeCheckboxLabel(node.label)"
          >
            <UITreeViewNodeCheckboxIndicator />
          </UITreeViewNodeCheckbox>

          <UITreeViewItemText>
            <Icon name="tabler:file" class="size-4 shrink-0" />
            {{ node.label }}
          </UITreeViewItemText>
        </NuxtLink>
      </UITreeViewItem>

      <UITreeViewItem v-else :aria-label="node.label">
        <UITreeViewNodeCheckbox
          v-if="isCheckboxMode"
          :disabled="nodeState.disabled"
          :aria-label="nodeCheckboxLabel(node.label)"
        >
          <UITreeViewNodeCheckboxIndicator />
        </UITreeViewNodeCheckbox>

        <UITreeViewItemText>
          <Icon name="tabler:file" class="size-4 shrink-0" />
          {{ node.label }}
        </UITreeViewItemText>

        <UITreeViewNodeRenameInput v-if="nodeState.renaming" />
      </UITreeViewItem>
    </UITreeViewNodeContext>
  </UITreeViewNodeProvider>
</template>
