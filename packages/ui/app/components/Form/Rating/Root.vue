<script setup lang="ts">
import {
  RatingGroup as ArkRatingGroup,
  type RatingGroupRootBaseProps,
  type RatingGroupRootProviderBaseProps,
  type UseRatingGroupReturn,
} from '@ark-ui/vue/rating-group'
import { useI18n } from 'vue-i18n'

import {
  ratingChromeKey,
  type RatingIntent,
  type RatingSize,
  type UIRatingSlots,
} from '~/utils/Components/Form/Rating/context'
import { ratingRootCVA } from '~/utils/Components/Form/Rating/variants'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface UIFormRatingRootSlots {
  root?: ClassValue
}

export interface RatingRootProps
  extends
    Omit<RatingGroupRootBaseProps, 'modelValue'>,
    Omit<RatingGroupRootProviderBaseProps, 'value'> {
  /** Pass the return value of `useRatingGroup()` to enable RootProvider mode. */
  value?: UseRatingGroupReturn
  intent?: RatingIntent
  /** Exposes `aria-invalid` on the control/items and error-colors the stars. */
  invalid?: boolean
  size?: RatingSize
  ui?: Partial<UIFormRatingRootSlots & UIRatingSlots>
}

const props = withDefaults(defineProps<RatingRootProps>(), {
  intent: 'primary',
  invalid: false,
  size: 'md',
  ui: undefined,
  value: undefined,
})

const modelValue = defineModel<number>({ required: false })

const attrs = useAttrs()

const { t, te } = useI18n()

/**
 * Ark defaults to English "1 stars". Use a `rating.valueText` i18n key when the
 * locale defines it (plural-ready: `"{count} star | {count} stars"`), otherwise fall
 * back to a correct singular/plural English string.
 */
const resolvedTranslations = computed<NonNullable<RatingGroupRootBaseProps['translations']>>(
  () => ({
    ratingValueText: (index: number) => {
      if (te('rating.valueText')) return t('rating.valueText', { count: index })
      return index === 1 ? '1 star' : `${index} stars`
    },
    ...props.translations,
  }),
)

provide(ratingChromeKey, {
  intent: toRef(props, 'intent'),
  invalid: toRef(props, 'invalid'),
  size: toRef(props, 'size'),
})

const isProvider = computed(() => props.value !== undefined)

const rootComponent = computed(() =>
  isProvider.value ? ArkRatingGroup.RootProvider : ArkRatingGroup.Root,
)

const rootProps = computed(() => {
  if (isProvider.value) {
    return pick(props, ['asChild', 'value'])
  }
  return pick(props, [
    'allowHalf',
    'asChild',
    'autoFocus',
    'count',
    'defaultValue',
    'disabled',
    'form',
    'id',
    'ids',
    'name',
    'readOnly',
    'required',
  ] as const)
})

const arkAttrs = computed(() => splitArkAttrs(attrs, ['ui', 'intent', 'size']))

const rootBindings = computed(() => {
  const base: Record<string, unknown> = {
    ...rootProps.value,
    ...arkAttrs.value,
    ...(isProvider.value ? {} : { translations: resolvedTranslations.value }),
    class: cn(
      ratingRootCVA({ intent: props.intent }),
      arkAttrs.value.class as ClassValue,
      props.ui?.root,
    ),
  }

  if (!isProvider.value && modelValue.value !== undefined) {
    base.modelValue = modelValue.value
    base['onUpdate:modelValue'] = (next: number) => {
      modelValue.value = next
    }
  }

  return base
})
</script>

<template>
  <component :is="rootComponent" v-bind="rootBindings">
    <slot />
  </component>
</template>
