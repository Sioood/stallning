<script setup lang="ts">
import {
  Accordion as ArkAccordion,
  type AccordionRootBaseProps,
  type AccordionRootProviderBaseProps,
  type UseAccordionReturn,
} from '@ark-ui/vue/accordion'

import {
  accordionChromeKey,
  type AccordionIntent,
  type AccordionSize,
} from '~/utils/Components/Accordion/context'
import { accordionRootCVA } from '~/utils/Components/Accordion/variants'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface UIAccordionSlots {
  root?: ClassValue
}

/** Forwards Ark `Accordion.Root` props, `v-model` (`modelValue`), events, and render strategy. */
export interface AccordionProps
  extends
    Omit<AccordionRootBaseProps, 'modelValue'>,
    Omit<AccordionRootProviderBaseProps, 'value'> {
  /**
   * Pass the return value of `useAccordion()` to enable **RootProvider** mode —
   * the component will be controlled entirely from outside via the Ark API object.
   * Omit (or leave `undefined`) to use the default **Root** mode with `v-model`.
   */
  value?: UseAccordionReturn['value']
  intent?: AccordionIntent
  size?: AccordionSize
  ui?: Partial<UIAccordionSlots>
}

const props = withDefaults(defineProps<AccordionProps>(), {
  intent: 'neutral',
  size: 'md',
  ui: undefined,
  value: undefined,
})

const modelValue = defineModel<string[]>({ required: false })

const attrs = useAttrs()

const intent = toRef(props, 'intent')
const size = toRef(props, 'size')

provide(accordionChromeKey, { intent, size })

const isProvider = computed(() => props.value !== undefined)

const rootComponent = computed(() =>
  isProvider.value ? ArkAccordion.RootProvider : ArkAccordion.Root,
)

const rootProps = computed(() => {
  if (isProvider.value) {
    return pick(props, ['asChild', 'lazyMount', 'unmountOnExit', 'value'] as const)
  }
  return pick(props, [
    'asChild',
    'collapsible',
    'defaultValue',
    'disabled',
    'id',
    'ids',
    'lazyMount',
    'multiple',
    'orientation',
    'unmountOnExit',
  ] as const)
})

const arkAttrs = computed(() => splitArkAttrs(attrs))

function handleKeydown(event: KeyboardEvent) {
  if (props.orientation === 'horizontal') return

  const target = event.target as HTMLButtonElement | null
  if (!target?.matches('[data-part="item-trigger"]')) return

  const triggers = Array.from(
    (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>(
      '[data-part="item-trigger"]:not(:disabled)',
    ),
  )
  const currentIndex = triggers.indexOf(target)
  if (currentIndex < 0) return

  let nextIndex: number | undefined
  switch (event.key) {
    case 'ArrowDown':
      nextIndex = (currentIndex + 1) % triggers.length
      break
    case 'ArrowUp':
      nextIndex = (currentIndex - 1 + triggers.length) % triggers.length
      break
    case 'Home':
      nextIndex = 0
      break
    case 'End':
      nextIndex = triggers.length - 1
      break
    default:
      return
  }

  event.preventDefault()
  triggers[nextIndex]?.focus()
}

const rootBindings = computed(() => {
  const base: Record<string, unknown> = {
    ...rootProps.value,
    ...arkAttrs.value,
    class: cn(
      accordionRootCVA({ intent: intent.value, size: size.value }),
      'w-full gap-0',
      arkAttrs.value.class as ClassValue,
      props.ui?.root,
    ),
  }
  if (!isProvider.value && modelValue.value !== undefined) {
    base.modelValue = modelValue.value
    base['onUpdate:modelValue'] = (next: string[]) => {
      modelValue.value = next
    }
  }
  return base
})
</script>

<template>
  <component :is="rootComponent" v-bind="rootBindings" @keydown.capture="handleKeydown">
    <slot />
  </component>
</template>
