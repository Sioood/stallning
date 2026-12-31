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
import type { ProgressCircularSize, ProgressIntent } from '~/utils/Components/Progress/context'

defineOptions({ inheritAttrs: false })

const progressCircleRootCVA = cva('inline-flex flex-col items-center', {
  variants: {
    intent: {
      accent: 'text-accent-text',
      neutral: 'text-neutral-text',
      primary: 'text-primary-text',
      secondary: 'text-secondary-text',
    } satisfies Record<ProgressIntent, string>,
    size: {
      'icon-lg': '',
      'icon-md': '',
      'icon-sm': '',
      lg: 'gap-2',
      md: 'gap-1.5',
      sm: 'gap-1',
    } satisfies Record<ProgressCircularSize, string>,
  },
})

const progressCircleLabelCVA = cva('', {
  variants: {
    intent: {
      accent: 'text-accent-text-subtle',
      neutral: 'text-neutral-text-subtle',
      primary: 'text-primary-text-subtle',
      secondary: 'text-secondary-text-subtle',
    } satisfies Record<ProgressIntent, string>,
    size: {
      'icon-lg': 'hidden',
      'icon-md': 'hidden',
      'icon-sm': 'hidden',
      lg: 'txt-h6',
      md: 'txt-base',
      sm: 'txt-small',
    } satisfies Record<ProgressCircularSize, string>,
  },
})

const progressCircleCVA = cva('shrink-0', {
  variants: {
    size: {
      'icon-lg': '[--size:1.25rem] [--thickness:calc(var(--size)/5)]',
      'icon-md': '[--size:0.94rem] [--thickness:calc(var(--size)/5)]',
      'icon-sm': '[--size:0.785rem] [--thickness:calc(var(--size)/5)]',
      lg: '[--size:7.5rem] [--thickness:calc(var(--size)/12)]',
      md: '[--size:5.5rem] [--thickness:calc(var(--size)/12)]',
      sm: '[--size:4rem] [--thickness:calc(var(--size)/12)]',
    } satisfies Record<ProgressCircularSize, string>,
  },
})

const progressCircleTrackCVA = cva('', {
  variants: {
    intent: {
      accent: 'stroke-accent-fill-subtle',
      neutral: 'stroke-neutral-fill-subtle',
      primary: 'stroke-primary-fill-subtle',
      secondary: 'stroke-secondary-fill-subtle',
    } satisfies Record<ProgressIntent, string>,
  },
})

const progressCircleRangeCVA = cva(
  'transition-[stroke-dashoffset,stroke] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none!',
  {
    variants: {
      intent: {
        accent: 'stroke-accent-fill',
        neutral: 'stroke-neutral-fill',
        primary: 'stroke-primary-fill',
        secondary: 'stroke-secondary-fill',
      } satisfies Record<ProgressIntent, string>,
    },
  },
)

const progressCircleValueTextCVA = cva(
  'pointer-events-none absolute inset-0 flex items-center justify-center font-mono tabular-nums',
  {
    variants: {
      intent: {
        accent: 'text-accent-text',
        neutral: 'text-neutral-text',
        primary: 'text-primary-text',
        secondary: 'text-secondary-text',
      } satisfies Record<ProgressIntent, string>,
      size: {
        'icon-lg': 'hidden',
        'icon-md': 'hidden',
        'icon-sm': 'hidden',
        lg: 'txt-label',
        md: 'txt-caption',
        sm: 'txt-small',
      } satisfies Record<ProgressCircularSize, string>,
    },
  },
)

interface UIProgressCircularSlots {
  circle?: ClassValue
  label?: ClassValue
  track?: ClassValue
  range?: ClassValue
  root?: ClassValue
  valueText?: ClassValue
}

interface UIProgressCircularProps
  extends ArkProgressRootBaseProps, Omit<ArkProgressRootProviderBaseProps, 'value'> {
  /**
   * Pass the return value of `useProgress()` to enable **RootProvider** mode —
   * the component will be controlled entirely from outside via the Ark API object.
   * Omit (or leave `undefined`) to use the default **Root** mode with `v-model`.
   */
  value?: UseProgressReturn['value']
  label?: string
  intent?: ProgressIntent
  size?: ProgressCircularSize
  ui?: Partial<UIProgressCircularSlots>
}

const modelValue = defineModel<number>({ default: null })

const props = withDefaults(defineProps<UIProgressCircularProps>(), {
  intent: 'neutral',
  label: '',
  size: 'md',
  ui: undefined,
  value: undefined,
})

const { locale, t, te } = useI18n()
const generatedId = useId()
const attrs = useAttrs()
const arkAttrs = computed(() => splitArkAttrs(attrs))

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

const rootBindings = computed(() => {
  const base: Record<string, unknown> = {
    ...arkAttrs.value,
    ...rootProps.value,
    class: cn(
      progressCircleRootCVA({ intent: props.intent, size: props.size }),
      arkAttrs.value.class as ClassValue,
      props.ui?.root,
    ),
  }

  if (!isProvider.value) {
    base.modelValue = modelValue.value ?? null
    base['onUpdate:modelValue'] = (v: number) => {
      modelValue.value = v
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
      :class="cn(progressCircleLabelCVA({ intent, size }), ui?.label)"
    >
      {{ $te(label) ? $t(label) : label }}
    </ArkProgress.Label>

    <div class="relative inline-flex items-center justify-center">
      <ArkProgress.Circle
        :aria-labelledby="label ? labelId : undefined"
        :class="cn(progressCircleCVA({ size }), ui?.circle)"
      >
        <ArkProgress.CircleTrack :class="cn(progressCircleTrackCVA({ intent }), ui?.track)" />
        <ArkProgress.CircleRange :class="cn(progressCircleRangeCVA({ intent }), ui?.range)" />
      </ArkProgress.Circle>
      <ArkProgress.ValueText
        :class="cn(progressCircleValueTextCVA({ intent, size }), ui?.valueText)"
      />
    </div>
  </component>
</template>

<style scoped>
@keyframes circle-range-indeterminate {
  0% {
    stroke-dasharray: calc(var(--circumference) / 2) calc(var(--circumference) / 2);
    stroke-dashoffset: 0;
  }

  100% {
    stroke-dasharray: calc(var(--circumference) / 2) calc(var(--circumference) / 2);
    stroke-dashoffset: calc(var(--circumference) * -1);
  }
}

:deep([data-part='circle-range'][data-state='indeterminate']) {
  animation: circle-range-indeterminate 1500ms linear infinite;
}
:deep([data-part='circle-range']) {
  stroke-linecap: round;
}

@media (prefers-reduced-motion: reduce) {
  :deep([data-part='circle-range']) {
    animation: none;
    transition: none;
  }
}
</style>
