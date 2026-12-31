<script setup lang="ts">
import { navigateTo } from '#app'
import {
  TabsRoot,
  TabsRootProvider,
  type TabsRootBaseProps as ArkTabsRootBaseProps,
  type TabsRootProviderBaseProps as ArkTabsRootProviderBaseProps,
  type UseTabsReturn,
} from '@ark-ui/vue/tabs'

import {
  tabsChromeKey,
  type TabsIntent,
  type TabsSize,
  type TabsTriggerLayout,
  type TabsVariant,
} from '~/utils/Components/Tabs/context'
import { tabsRootCVA } from '~/utils/Components/Tabs/variants'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface UITabsRootSlots {
  root?: ClassValue
}

/**
 * Tabs root component.
 *
 * Supports both Root (controlled/uncontrolled via `v-model`) and
 * RootProvider (pass a `useTabs()` return via `:value`) modes.
 *
 * Compose manually with sub-components:
 * - `<UITabsList>` + `<UITabsTrigger>` + `<UITabsIndicator>`
 * - `<UITabsContent>`
 *
 * For automated list/content from `options`, use `<UITabs>` instead.
 */
export interface TabsRootProps
  extends ArkTabsRootBaseProps, Omit<ArkTabsRootProviderBaseProps, 'value'> {
  /** Pass the return value of `useTabs()` to enable RootProvider mode. */
  value?: UseTabsReturn['value']
  variant?: TabsVariant
  intent?: TabsIntent
  size?: TabsSize
  /** Icon + label layout inside each trigger (`stacked` = icon above label). */
  triggerLayout?: TabsTriggerLayout
  /**
   * Render triggers as plain navigation links/buttons with current state instead of
   * ARIA tabs (use when there are no content panels).
   */
  navigation?: boolean
  ui?: Partial<UITabsRootSlots>
}

const modelValue = defineModel<string>()

const props = withDefaults(defineProps<TabsRootProps>(), {
  activationMode: 'automatic',
  composite: true,
  intent: 'primary',
  loopFocus: true,
  navigation: false,
  orientation: 'horizontal',
  size: 'md',
  triggerLayout: 'inline',
  ui: undefined,
  value: undefined,
  variant: 'line',
})

const attrs = useAttrs()

provide(tabsChromeKey, {
  intent: computed(() => props.intent),
  navigation: computed(() => props.navigation),
  orientation: computed(() => props.orientation),
  size: computed(() => props.size),
  triggerLayout: computed(() => props.triggerLayout),
  variant: computed(() => props.variant),
})

const isProvider = computed(() => props.value !== undefined)

const rootComponent = computed(() => (isProvider.value ? TabsRootProvider : TabsRoot))

const rootProps = computed(() => {
  if (isProvider.value) {
    return pick(props, ['asChild', 'lazyMount', 'unmountOnExit', 'value'] as const)
  }
  const navigate =
    props.navigate !== undefined
      ? props.navigate
      : props.navigation
        ? (details: { href: string }) => {
            if (details.href.startsWith('http')) return
            void navigateTo(details.href)
          }
        : undefined
  return {
    ...pick(props, [
      'asChild',
      'activationMode',
      'composite',
      'defaultValue',
      'deselectable',
      'id',
      'ids',
      'lazyMount',
      'loopFocus',
      'orientation',
      'translations',
      'unmountOnExit',
    ] as const),
    navigate,
  }
})

const arkAttrs = computed(() => splitArkAttrs(attrs))

const rootClass = computed(() =>
  cn(
    tabsRootCVA({ orientation: props.orientation, variant: props.variant }),
    arkAttrs.value.class as ClassValue,
    props.ui?.root,
  ),
)
</script>

<template>
  <component
    :is="rootComponent"
    v-if="isProvider"
    v-bind="{ ...rootProps, ...arkAttrs, class: rootClass }"
  >
    <slot />
  </component>

  <component
    :is="rootComponent"
    v-else
    v-bind="{ ...rootProps, ...arkAttrs, class: rootClass }"
    :model-value="modelValue"
    @update:model-value="(next) => (modelValue = next)"
    @value-change="(details) => (modelValue = details.value)"
  >
    <slot />
  </component>
</template>

<style scoped>
:deep([data-part='indicator']) {
  left: var(--left);
  top: var(--top);
  width: var(--width);
  height: var(--height);
}
</style>
