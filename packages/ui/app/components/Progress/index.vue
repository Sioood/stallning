<script setup lang="ts">
import {
  Progress as ArkProgress,
  type ProgressRootBaseProps as ArkProgressRootBaseProps,
  type ProgressRootProviderBaseProps as ArkProgressRootProviderBaseProps,
  type UseProgressReturn,
} from '@ark-ui/vue/progress'
import { cva } from 'class-variance-authority'
import { useI18n } from 'vue-i18n'

import type { ClassValue } from 'vue'
import type { ProgressIntent, ProgressSize } from '~/utils/Components/Progress/context'

defineOptions({ inheritAttrs: false })

const progressRootCVA = cva('grid w-full min-w-0 grid-cols-2 items-center', {
  variants: {
    size: {
      lg: 'gap-x-3 gap-y-3',
      md: 'gap-x-2 gap-y-2.5',
      sm: 'gap-x-2 gap-y-2',
    } satisfies Record<ProgressSize, string>,
  },
})

const progressLabelCVA = cva('', {
  variants: {
    intent: {
      accent: 'text-accent-text-subtle',
      neutral: 'text-neutral-text-subtle',
      primary: 'text-primary-text-subtle',
      secondary: 'text-secondary-text-subtle',
    } satisfies Record<ProgressIntent, string>,
    size: {
      lg: 'text-lg',
      md: 'text-base',
      sm: 'text-small',
    } satisfies Record<ProgressSize, string>,
  },
})

const progressTrackCVA = cva('overflow-hidden rounded-xs', {
  variants: {
    intent: {
      accent: 'bg-accent-fill-subtle',
      neutral: 'bg-neutral-fill-subtle',
      primary: 'bg-primary-fill-subtle',
      secondary: 'bg-secondary-fill-subtle',
    } satisfies Record<ProgressIntent, string>,
    orientation: {
      horizontal: '',
      vertical: 'h-50 w-1.5',
    } satisfies Record<'horizontal' | 'vertical', string>,
    size: {
      lg: 'col-span-full h-2.5',
      md: 'col-span-full h-2',
      sm: 'col-span-full h-1.5',
    } satisfies Record<ProgressSize, string>,
  },
})

const progressRangeCVA = cva(
  'rounded-xs transition-[width,height] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none!',
  {
    variants: {
      intent: {
        accent: 'bg-accent-fill',
        neutral: 'bg-neutral-fill',
        primary: 'bg-primary-fill',
        secondary: 'bg-secondary-fill',
      } satisfies Record<ProgressIntent, string>,
      size: {
        lg: 'h-full',
        md: 'h-full',
        sm: 'h-full',
      } satisfies Record<ProgressSize, string>,
    },
  },
)

const progressValueTextCVA = cva('text-right font-mono text-neutral-text-subtle tabular-nums', {
  variants: {
    intent: {
      accent: 'text-accent-text-subtle',
      neutral: 'text-neutral-text-subtle',
      primary: 'text-primary-text-subtle',
      secondary: 'text-secondary-text-subtle',
    } satisfies Record<ProgressIntent, string>,
    size: {
      lg: 'text-base',
      md: 'text-caption',
      sm: 'text-small',
    } satisfies Record<ProgressSize, string>,
  },
})

interface UIProgressSlots {
  label?: ClassValue
  range?: ClassValue
  root?: ClassValue
  track?: ClassValue
  valueText?: ClassValue
}

interface UIProgressProps
  extends ArkProgressRootBaseProps, Omit<ArkProgressRootProviderBaseProps, 'value'> {
  /**
   * Pass the return value of `useProgress()` to enable **RootProvider** mode —
   * the component will be controlled entirely from outside via the Ark API object.
   * Omit (or leave `undefined`) to use the default **Root** mode with `v-model`.
   */
  value?: UseProgressReturn['value']
  label?: string
  intent?: ProgressIntent
  size?: ProgressSize
  ui?: Partial<UIProgressSlots>
}

const modelValue = defineModel<number>({ default: null })

const props = withDefaults(defineProps<UIProgressProps>(), {
  intent: 'neutral',
  label: '',
  size: 'md',
  ui: undefined,
  value: undefined,
})

const { locale, t, te } = useI18n()
const generatedId = useId()

const labelId = computed(() => props.ids?.label ?? `progress-${generatedId}-label`)

const resolvedTranslations = computed(() => ({
  value: ({
    value,
    percent,
    formatter,
  }: {
    value: number | null
    percent: number
    formatter: Intl.NumberFormat
  }) => {
    if (value === null) return te('progress.loading') ? t('progress.loading') : 'loading...'
    return te('progress.value')
      ? t('progress.value', { percent: Math.round(percent) })
      : formatter.format(percent / 100)
  },
  ...props.translations,
}))

const isProvider = computed(() => props.value !== undefined)

const rootComponent = computed(() =>
  isProvider.value ? ArkProgress.RootProvider : ArkProgress.Root,
)

const rootProps = computed(() => {
  if (isProvider.value) {
    return pick(props, ['asChild', 'value'] as const)
  }
  return {
    ...pick(props, [
      'asChild',
      'defaultValue',
      'formatOptions',
      'id',
      'ids',
      'max',
      'min',
      'orientation',
      'translations',
    ] as const),
    ids: { ...props.ids, label: labelId.value },
    locale: locale.value,
    translations: resolvedTranslations.value,
  }
})

const attrs = useAttrs()
const arkAttrs = computed(() => splitArkAttrs(attrs))

const rootBindings = computed(() => {
  const base: Record<string, unknown> = {
    ...arkAttrs.value,
    ...rootProps.value,
    class: cn(
      progressRootCVA({ size: props.size }),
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
    <ArkProgress.Label
      v-if="label"
      :id="labelId"
      :class="cn(progressLabelCVA({ intent, size }), ui?.label)"
    >
      {{ $te(label) ? $t(label) : label }}
    </ArkProgress.Label>
    <ArkProgress.ValueText :class="cn(progressValueTextCVA({ intent, size }), ui?.valueText)" />
    <ArkProgress.Track
      :aria-labelledby="label ? labelId : undefined"
      :class="cn(progressTrackCVA({ intent, size, orientation }), ui?.track)"
    >
      <ArkProgress.Range :class="cn(progressRangeCVA({ intent, size }), ui?.range)" />
    </ArkProgress.Track>
  </component>
</template>

<style scoped>
@keyframes indeterminate {
  0% {
    transform: translateX(-100%);
  }
  80% {
    transform: translateX(200%);
  }
  100% {
    transform: translateX(200%);
  }
}

:deep([data-part='range'][data-state='indeterminate']) {
  @apply w-1/2;
  animation: indeterminate 1500ms ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  :deep([data-part='range']) {
    transition: none;
  }

  :deep([data-part='range'][data-state='indeterminate']) {
    animation: none;
  }
}
</style>
