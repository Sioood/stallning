<script setup lang="ts">
import { Select as ArkSelect, useSelectContext } from '@ark-ui/vue/select'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface SelectListProps {
  ui?: ClassValue
}

withDefaults(defineProps<SelectListProps>(), {
  ui: undefined,
})

const select = useSelectContext()
const attrs = useAttrs()

const triggerId = computed(() => String(select.value.getTriggerProps().id ?? ''))
const contentIsListbox = computed(() => select.value.getContentProps().role === 'listbox')

const listAttrs = computed(() => {
  const { ui: _ui, ...rest } = attrs as Record<string, unknown> & { ui?: ClassValue }
  const { 'aria-label': explicitLabel, 'aria-labelledby': explicitLabelledBy, ...other } = rest
  const label = typeof explicitLabel === 'string' ? explicitLabel : undefined
  const labelledBy = typeof explicitLabelledBy === 'string' ? explicitLabelledBy : undefined

  if (contentIsListbox.value) {
    // Ark renders the content itself as the listbox when composite, so the list
    // must stay a plain, non-focusable wrapper to avoid an invalid ARIA child.
    return {
      ...other,
      'aria-activedescendant': undefined,
      'aria-labelledby': undefined,
      'aria-multiselectable': undefined,
      role: undefined,
      tabindex: undefined,
    }
  }

  if (labelledBy) return { ...other, 'aria-labelledby': labelledBy }
  if (label) return { ...other, 'aria-label': label }

  // Ark points the listbox at the trigger. Resolve the trigger's own label so the
  // listbox is named by the visible label (or aria-label) rather than a control.
  const trigger = typeof document === 'undefined' ? null : document.getElementById(triggerId.value)
  const triggerLabelledBy = trigger?.getAttribute('aria-labelledby')
  const triggerLabel = trigger?.getAttribute('aria-label')
  if (triggerLabelledBy) return { ...other, 'aria-labelledby': triggerLabelledBy }
  if (triggerLabel) return { ...other, 'aria-label': triggerLabel }
  return other
})
</script>

<template>
  <ArkSelect.List v-bind="listAttrs" :class="cn(listAttrs.class as ClassValue, ui)">
    <slot />
  </ArkSelect.List>
</template>
