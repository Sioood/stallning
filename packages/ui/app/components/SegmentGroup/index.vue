<script setup lang="ts">
import {
  SegmentGroup as ArkSegmentGroup,
  type SegmentGroupRootBaseProps as ArkSegmentGroupRootBaseProps,
  type SegmentGroupRootProviderBaseProps as ArkSegmentGroupRootProviderBaseProps,
  type UseSegmentGroupReturn,
} from '@ark-ui/vue/segment-group'

import {
  segmentedRootCVA,
  type SegmentedOrientation,
  type SegmentedVariant,
} from '~/utils/Components/Segmented/variants'
import {
  segmentGroupChromeKey,
  type SegmentGroupIntent,
  type SegmentGroupSize,
} from '~/utils/Components/SegmentGroup/context'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface UISegmentGroupSlots {
  root?: ClassValue
  indicator?: ClassValue
  item?: ClassValue
  itemControl?: ClassValue
  itemText?: ClassValue
}

interface SegmentGroupOption {
  disabled?: boolean
  value: string
  label?: string
}

export interface SegmentGroupProps
  extends ArkSegmentGroupRootBaseProps, Omit<ArkSegmentGroupRootProviderBaseProps, 'value'> {
  /**
   * Pass the return value of `useSegmentGroup()` to enable **RootProvider** mode.
   * Omit (or leave `undefined`) to use the default **Root** mode with `v-model`.
   */
  value?: UseSegmentGroupReturn['value']
  /** Visual style variant. @default 'default' */
  variant?: SegmentedVariant
  /** Visual intent for the group. @default 'primary' */
  intent?: SegmentGroupIntent
  /** Visual size for the items. @default 'md' */
  size?: SegmentGroupSize
  /** Layout orientation. @default 'horizontal' */
  orientation?: SegmentedOrientation
  /** Stretch the group and items to fill available width. @default false */
  fullWidth?: boolean
  /** Predefined options to render. */
  options?: SegmentGroupOption[]
  /** Slot-level class overrides. */
  ui?: Partial<UISegmentGroupSlots>
}

const modelValue = defineModel<string>()

const props = withDefaults(defineProps<SegmentGroupProps>(), {
  disabled: false,
  form: undefined,
  fullWidth: false,
  intent: 'primary',
  name: undefined,
  options: () => [],
  orientation: 'horizontal',
  readOnly: false,
  size: 'md',
  ui: undefined,
  value: undefined,
  variant: 'line',
})

const attrs = useAttrs()

provide(segmentGroupChromeKey, {
  fullWidth: computed(() => props.fullWidth),
  intent: computed(() => props.intent),
  orientation: computed(() => props.orientation),
  size: computed(() => props.size),
  variant: computed(() => props.variant),
})

const isProvider = computed(() => props.value !== undefined)

const rootComponent = computed(() =>
  isProvider.value ? ArkSegmentGroup.RootProvider : ArkSegmentGroup.Root,
)

const rootProps = computed(() => {
  if (isProvider.value) {
    return pick(props, ['asChild', 'value'] as const)
  }
  return pick(props, [
    'asChild',
    'defaultValue',
    'disabled',
    'form',
    'id',
    'ids',
    'name',
    'orientation',
    'readOnly',
  ] as const)
})

const arkAttrs = computed(() => splitArkAttrs(attrs))

const rootBindings = computed(() => ({
  ...rootProps.value,
  ...arkAttrs.value,
  ...(arkAttrs.value['aria-labelledby'] ? {} : { 'aria-labelledby': undefined }),
  class: rootClass.value,
}))

const resolvedOptions = computed(() => (props.options.length > 0 ? props.options : []))

const rootClass = computed(() =>
  cn(
    segmentedRootCVA({
      intent: props.intent,
      orientation: props.orientation,
      size: props.size,
      variant: props.variant,
    }),
    props.fullWidth && 'flex w-full',
    arkAttrs.value.class as string,
    props.ui?.root,
  ),
)
</script>

<template>
  <component :is="rootComponent" v-if="isProvider" v-bind="rootBindings">
    <UISegmentGroupIndicator :class="ui?.indicator" />
    <UISegmentGroupItem
      v-for="option in resolvedOptions"
      :key="option.value"
      :value="option.value"
      :disabled="props.disabled || option.disabled"
      :ui="{ root: ui?.item }"
    >
      <UISegmentGroupItemText :ui="{ root: ui?.itemText }">
        {{ option.label ?? option.value }}
      </UISegmentGroupItemText>
      <UISegmentGroupItemControl :class="cn('hidden', ui?.itemControl)" />
      <UISegmentGroupItemHiddenInput />
    </UISegmentGroupItem>
    <slot />
  </component>

  <component
    :is="rootComponent"
    v-else
    v-bind="rootBindings"
    :model-value="modelValue"
    @update:model-value="(next) => (modelValue = next ?? undefined)"
    @value-change="(details) => (modelValue = details.value ?? undefined)"
  >
    <UISegmentGroupIndicator :class="ui?.indicator" />
    <UISegmentGroupItem
      v-for="option in resolvedOptions"
      :key="option.value"
      :value="option.value"
      :disabled="props.disabled || option.disabled"
      :ui="{ root: ui?.item }"
    >
      <UISegmentGroupItemText :ui="{ root: ui?.itemText }">
        {{ option.label ?? option.value }}
      </UISegmentGroupItemText>
      <UISegmentGroupItemControl :class="cn('hidden', ui?.itemControl)" />
      <UISegmentGroupItemHiddenInput />
    </UISegmentGroupItem>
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
