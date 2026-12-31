<script setup lang="ts">
import { Steps as ArkSteps, type StepsItemBaseProps } from '@ark-ui/vue/steps'

import { stepsChromeKey, type StepsIntent, type StepsSize } from '~/utils/Components/Steps/context'
import { stepsItemCVA } from '~/utils/Components/Steps/variants'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface UIStepsItemSlots {
  root?: ClassValue
}

export interface StepsItemProps extends StepsItemBaseProps {
  intent?: StepsIntent
  size?: StepsSize
  ui?: Partial<UIStepsItemSlots>
}

const props = withDefaults(defineProps<StepsItemProps>(), {
  intent: undefined,
  size: undefined,
  ui: undefined,
})

const attrs = useAttrs()

const chrome = inject(stepsChromeKey, null)

const intent = computed<StepsIntent>(() => props.intent ?? chrome?.intent.value ?? 'neutral')
const size = computed<StepsSize>(() => props.size ?? chrome?.size.value ?? 'md')

const itemProps = computed(() => pick(props, ['asChild', 'index'] as const))

const itemAttrs = computed(() => {
  const { ui: _ui, ...rest } = attrs as Record<string, unknown> & {
    ui?: Partial<UIStepsItemSlots>
  }
  return {
    ...rest,
    // The list is a `tablist`; its direct item wrappers must not be exposed as
    // unroled elements with `aria-current`. The current step is exposed by the
    // `role="tab"` trigger (`aria-selected`), so hide the wrapper from the AX tree.
    'aria-current': undefined,
    role: 'presentation',
  }
})
</script>

<template>
  <ArkSteps.Item
    v-bind="{ ...itemProps, ...itemAttrs }"
    :class="cn(stepsItemCVA({ intent, size }), 'min-w-0', ui?.root)"
  >
    <slot />
  </ArkSteps.Item>
</template>
