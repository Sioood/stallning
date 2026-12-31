<script setup lang="ts">
import {
  Slider as ArkSlider,
  type SliderRootBaseProps as ArkSliderRootBaseProps,
  type SliderRootProviderBaseProps as ArkSliderRootProviderBaseProps,
  type UseSliderReturn,
} from '@ark-ui/vue/slider'
import { cva } from 'class-variance-authority'

import type { FieldProps } from '~ui/app/components/Form/Field.vue'

import type { ClassValue } from 'vue'
import type { UISliderSlots } from '~/utils/Components/Form/context'

defineOptions({ inheritAttrs: false })

const sliderRootCVA = cva('flex w-full flex-col', {
  variants: {
    orientation: {
      horizontal: '',
      vertical: 'h-full items-center',
    } satisfies Record<'horizontal' | 'vertical', string>,
  },
})

const sliderLabelCVA = cva('min-w-0 data-[disabled]:text-neutral-text-subtle', {
  variants: {
    disabled: {
      true: 'opacity-[0.85]',
    },
    intent: {
      accent: 'text-accent-text',
      neutral: 'text-neutral-text',
      primary: 'text-primary-text',
      secondary: 'text-secondary-text',
    } satisfies Record<FormSliderIntent, string>,
    size: {
      lg: 'txt-h6',
      md: 'txt-label',
      sm: 'txt-caption',
    } satisfies Record<FormSliderSize, string>,
  },
})

const sliderValueTextCVA = cva('shrink-0 text-right font-mono whitespace-nowrap tabular-nums', {
  variants: {
    disabled: {
      true: 'opacity-[0.85]',
    },
    intent: {
      accent: 'text-accent-text-subtle',
      neutral: 'text-neutral-text-subtle',
      primary: 'text-primary-text-subtle',
      secondary: 'text-secondary-text-subtle',
    } satisfies Record<FormSliderIntent, string>,
    invalid: {
      true: 'text-error-text',
    },
    size: {
      lg: 'txt-base',
      md: 'txt-caption',
      sm: 'txt-small',
    } satisfies Record<FormSliderSize, string>,
  },
})

const sliderWrapperCVA = cva('flex', {
  compoundVariants: [
    { class: 'h-6', orientation: 'horizontal', size: 'lg' },
    { class: 'h-5', orientation: 'horizontal', size: 'md' },
    { class: 'h-4', orientation: 'horizontal', size: 'sm' },
  ],
  variants: {
    orientation: {
      horizontal: 'w-full flex-col',
      vertical: 'min-h-40 flex-1',
    } satisfies Record<'horizontal' | 'vertical', string>,
    size: {
      lg: 'mt-4',
      md: 'mt-3',
      sm: 'mt-2',
    } satisfies Record<FormSliderSize, string>,
  },
})

const sliderControlCVA = cva('relative flex touch-none select-none', {
  variants: {
    orientation: {
      horizontal: 'w-full items-center',
      vertical: 'h-full flex-col items-center',
    } satisfies Record<'horizontal' | 'vertical', string>,
  },
})

const sliderTrackCVA = cva('relative overflow-hidden', {
  variants: {
    disabled: {
      true: 'opacity-50',
    },
    intent: {
      accent: 'bg-accent-fill-subtle-hover',
      neutral: 'bg-neutral-fill-subtle-hover',
      primary: 'bg-primary-fill-subtle-hover',
      secondary: 'bg-secondary-fill-subtle-hover',
    } satisfies Record<FormSliderIntent, string>,
    invalid: {
      true: 'bg-error-fill-subtle-hover',
    },
    orientation: {
      horizontal: 'w-full',
      vertical: 'h-full',
    } satisfies Record<'horizontal' | 'vertical', string>,
    size: {
      lg: 'data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5',
      md: 'data-[orientation=horizontal]:h-1 data-[orientation=vertical]:w-1',
      sm: 'data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5',
    } satisfies Record<FormSliderSize, string>,
  },
})

const sliderRangeCVA = cva('', {
  variants: {
    disabled: {
      true: 'opacity-50',
    },
    intent: {
      accent: 'bg-accent-fill',
      neutral: 'bg-neutral-fill',
      primary: 'bg-primary-fill',
      secondary: 'bg-secondary-fill',
    } satisfies Record<FormSliderIntent, string>,
    invalid: {
      true: 'bg-error-fill',
    },
    orientation: {
      horizontal: 'h-full',
      vertical: 'w-full',
    } satisfies Record<'horizontal' | 'vertical', string>,
  },
})

const sliderThumbCVA = cva(
  [
    'not-data-[disabled]:cursor-pointer',
    'data-[disabled]:cursor-not-allowed',
    'data-[readonly]:not-data-[disabled]:cursor-default',
  ],
  {
    variants: {
      intent: {
        accent:
          'border-accent-border bg-accent-fill disabled:pointer-events-none disabled:opacity-40 data-[disabled]:bg-accent-fill-subtle data-[readonly]:not-data-[disabled]:not-data-[invalid]:border-accent-border-subtle data-[readonly]:not-data-[disabled]:not-data-[invalid]:bg-accent-fill-subtle',
        neutral:
          'border-neutral-border bg-neutral-fill disabled:pointer-events-none disabled:opacity-40 data-[disabled]:bg-neutral-fill-subtle data-[readonly]:not-data-[disabled]:not-data-[invalid]:border-neutral-border-subtle data-[readonly]:not-data-[disabled]:not-data-[invalid]:bg-neutral-fill-subtle',
        primary:
          'border-primary-border bg-primary-fill disabled:pointer-events-none disabled:opacity-40 data-[disabled]:bg-primary-fill-subtle data-[readonly]:not-data-[disabled]:not-data-[invalid]:border-primary-border-subtle data-[readonly]:not-data-[disabled]:not-data-[invalid]:bg-primary-fill-subtle',
        secondary:
          'border-secondary-border bg-secondary-fill disabled:pointer-events-none disabled:opacity-40 data-[disabled]:bg-secondary-fill-subtle data-[readonly]:not-data-[disabled]:not-data-[invalid]:border-secondary-border-subtle data-[readonly]:not-data-[disabled]:not-data-[invalid]:bg-secondary-fill-subtle',
      } satisfies Record<FormSliderIntent, string>,
      invalid: {
        true: 'border-error-border bg-error-fill',
      },
      size: {
        lg: 'size-5 rounded-xs border',
        md: 'size-4 rounded-xs border',
        sm: 'size-3 rounded-xs border',
      } satisfies Record<FormSliderSize, string>,
    },
  },
)

const sliderDraggingIndicatorCVA = cva(['absolute', 'z-50', 'tabular-nums', 'font-mono'], {
  variants: {
    intent: {
      accent: 'bg-accent-surface text-accent-text',
      neutral: 'bg-neutral-surface text-neutral-text',
      primary: 'bg-primary-surface text-primary-text',
      secondary: 'bg-secondary-surface text-secondary-text',
    } satisfies Record<FormSliderIntent, string>,
    size: {
      lg: 'txt-base left-1/2 h-fit w-fit px-3 py-1.5 data-[orientation="horizontal"]:-top-[200%] data-[orientation="vertical"]:-left-[225%]',
      md: 'txt-caption left-1/2 h-fit w-fit px-2 py-1 data-[orientation="horizontal"]:-top-[225%] data-[orientation="vertical"]:-left-[275%]',
      sm: 'txt-small left-1/2 h-fit w-fit px-1 py-0.5 data-[orientation="horizontal"]:-top-[225%] data-[orientation="vertical"]:-left-[275%]',
    } satisfies Record<FormSliderSize, string>,
  },
})

const sliderDraggingIndicatorArrowCVA = cva('absolute border-transparent', {
  variants: {
    intent: {
      accent: 'border-t-accent-surface',
      neutral: 'border-t-neutral-surface',
      primary: 'border-t-primary-surface',
      secondary: 'border-t-secondary-surface',
    } satisfies Record<FormSliderIntent, string>,
    size: {
      lg: 'top-full left-1/2 -translate-x-1/2 border-4 data-[orientation="vertical"]:top-1/2 data-[orientation="vertical"]:-left-full',
      md: 'border-4 data-[orientation="horizontal"]:top-full data-[orientation="horizontal"]:left-1/2 data-[orientation="horizontal"]:-translate-x-1/2 data-[orientation="vertical"]:left-full data-[orientation="vertical"]:translate-y-1/2 data-[orientation="vertical"]:-rotate-90',
      sm: 'top-full left-1/2 -translate-x-1/2 border-4 data-[orientation="vertical"]:top-1/2 data-[orientation="vertical"]:-left-full',
    } satisfies Record<FormSliderSize, string>,
  },
})

const sliderMarkerGroupCVA = cva('flex', {
  variants: {
    orientation: {
      horizontal: 'mt-3 w-full justify-between px-1',
      vertical: 'ml-6 h-full flex-col justify-between py-1',
    } satisfies Record<'horizontal' | 'vertical', string>,
  },
})

const sliderMarkerCVA = cva(
  'relative flex flex-col items-center duration-200 ease-in-out before:transition-colors',
  {
    variants: {
      intent: {
        accent:
          "text-accent-text-subtle before:bg-neutral-fill-subtle-hover [&[data-is-range='false'][data-state='under-value']::before]:bg-neutral-fill [&[data-state='at-value']::before]:bg-neutral-fill",
        neutral:
          "text-neutral-text-subtle before:bg-neutral-fill-subtle-hover [&[data-is-range='false'][data-state='under-value']::before]:bg-neutral-fill [&[data-state='at-value']::before]:bg-neutral-fill",
        primary:
          "text-primary-text-subtle before:bg-neutral-fill-subtle-hover [&[data-is-range='false'][data-state='under-value']::before]:bg-neutral-fill [&[data-state='at-value']::before]:bg-neutral-fill",
        secondary:
          "text-secondary-text-subtle before:bg-neutral-fill-subtle-hover [&[data-is-range='false'][data-state='under-value']::before]:bg-neutral-fill [&[data-state='at-value']::before]:bg-neutral-fill",
      } satisfies Record<FormSliderIntent, string>,
      size: {
        lg: "txt-base before:absolute before:-top-1 before:left-1/2 before:block before:size-0.5 before:content-['\u200B'] data-[orientation='horizontal']:pt-1 data-[orientation='horizontal']:before:-translate-x-1/2 data-[orientation='vertical']:pl-1 data-[orientation='vertical']:before:top-1/2 data-[orientation='vertical']:before:-left-2 data-[orientation='vertical']:before:-translate-y-1/2",
        md: "txt-caption before:absolute before:-top-1 before:left-1/2 before:block before:size-0.5 before:content-['\u200B'] data-[orientation='horizontal']:pt-1 data-[orientation='horizontal']:before:-translate-x-1/2 data-[orientation='vertical']:pl-1 data-[orientation='vertical']:before:top-1/2 data-[orientation='vertical']:before:-left-2 data-[orientation='vertical']:before:-translate-y-1/2",
        sm: "txt-small before:absolute before:-top-1 before:left-1/2 before:block before:size-0.5 before:content-['\u200B'] data-[orientation='horizontal']:pt-1 data-[orientation='horizontal']:before:-translate-x-1/2 data-[orientation='vertical']:pl-1 data-[orientation='vertical']:before:top-1/2 data-[orientation='vertical']:before:-left-2 data-[orientation='vertical']:before:-translate-y-1/2",
      } satisfies Record<FormSliderSize, string>,
    },
  },
)

export type FormSliderIntent = 'neutral' | 'primary' | 'secondary' | 'accent'
export type FormSliderSize = 'sm' | 'md' | 'lg'

export interface SliderProps
  extends
    Omit<ArkSliderRootBaseProps, 'modelValue'>,
    Omit<ArkSliderRootProviderBaseProps, 'value'>,
    Omit<FieldProps, 'ui' | 'hideLabel' | 'intent' | 'size' | 'ids'> {
  /**
   * Pass the return value of `useSlider()` to enable **RootProvider** mode.
   * Omit (or leave `undefined`) to use the default **Root** mode with `v-model`.
   */
  value?: UseSliderReturn['value']
  /** Custom format function for ValueText. Receives `(value, index)`. Default: `${value}` */
  formatValue?: (value: number, index: number) => string
  intent?: FormSliderIntent
  size?: FormSliderSize
  ui?: Partial<UISliderSlots>
  /** Mark values to render as `Slider.Marker` children. */
  marks?: number[]
}

const modelValue = defineModel<number[]>({ required: false })

const props = withDefaults(defineProps<SliderProps>(), {
  error: undefined,
  formatValue: undefined,
  helperText: undefined,
  intent: 'neutral',
  label: undefined,
  marks: () => [],
  orientation: 'horizontal',
  size: 'md',
  ui: undefined,
  value: undefined,
})

const attrs = useAttrs()

const isProvider = computed(() => props.value !== undefined)

const rootComponent = computed(() => (isProvider.value ? ArkSlider.RootProvider : ArkSlider.Root))

const rootProps = computed(() => {
  if (isProvider.value) {
    return pick(props, ['asChild', 'value'] as const)
  }
  return pick(props, [
    'aria-label',
    'aria-labelledby',
    'asChild',
    'defaultValue',
    'dir',
    'disabled',
    'form',
    'getAriaValueText',
    'getRootNode',
    'id',
    'ids',
    'invalid',
    'max',
    'min',
    'minStepsBetweenThumbs',
    'name',
    'orientation',
    'origin',
    'readOnly',
    'step',
    'thumbAlignment',
    'thumbCollisionBehavior',
    'thumbSize',
  ] as const)
})

const arkAttrs = computed(() =>
  splitArkAttrs(attrs, ['ui', 'label', 'error', 'helperText', 'formatValue', 'marks']),
)

const orientation = computed(() => props.orientation ?? 'horizontal')

const disabled = computed(() => Boolean(props.disabled))
const invalid = computed(() => Boolean(props.invalid || String(props.error ?? '').length > 0))
const readOnly = computed(() => Boolean(props.readOnly))

const rootBindings = computed(() => {
  const base: Record<string, unknown> = {
    ...rootProps.value,
    ...arkAttrs.value,
    class: cn(
      sliderRootCVA({ orientation: orientation.value }),
      arkAttrs.value.class as ClassValue,
    ),
    'data-invalid': invalid.value ? '' : undefined,
    'data-readonly': readOnly.value ? '' : undefined,
  }
  if (!isProvider.value) {
    base.modelValue = modelValue.value
    base['onUpdate:modelValue'] = (v: number[]) => {
      modelValue.value = v
    }
  }
  return base
})

const fieldProps = computed(() => ({
  ...pick(props, [
    'asChild',
    'disabled',
    'error',
    'helperText',
    'id',
    'ids',
    'label',
    'readOnly',
    'required',
  ] as const),
  invalid: invalid.value,
}))

const defaultFormatValue = (v: number, _index: number): string => `${v}`

const formatFn = computed(() => props.formatValue ?? defaultFormatValue)
</script>

<template>
  <UIFormField v-bind="fieldProps" :ui hide-label>
    <component :is="rootComponent" v-bind="rootBindings">
      <ArkSlider.Context v-slot="api">
        <div
          :class="
            cn(
              'flex items-center justify-between gap-2',
              orientation === 'vertical' && 'flex-col gap-1',
            )
          "
        >
          <ArkSlider.Label
            :class="
              cn(
                sliderLabelCVA({ intent, size, disabled }),
                orientation === 'vertical' && 'text-center',
                ui?.label,
              )
            "
          >
            {{ label }}
          </ArkSlider.Label>
          <ArkSlider.ValueText
            :class="
              cn(
                sliderValueTextCVA({ intent, size, disabled, invalid }),
                orientation === 'vertical' && 'text-center',
                ui?.valueText,
              )
            "
          >
            <slot name="value-text" :values="api.value" :format="formatFn">
              {{ api.value.map((v: number, i: number) => formatFn(v, i)).join(' – ') }}
            </slot>
          </ArkSlider.ValueText>
        </div>

        <div :class="sliderWrapperCVA({ orientation, size })">
          <ArkSlider.Control :class="cn(sliderControlCVA({ orientation }), ui?.control)">
            <ArkSlider.Track
              :class="
                cn(sliderTrackCVA({ intent, orientation, size, disabled, invalid }), ui?.track)
              "
            >
              <ArkSlider.Range
                :class="cn(sliderRangeCVA({ intent, orientation, disabled, invalid }), ui?.range)"
              />
            </ArkSlider.Track>

            <ArkSlider.Thumb
              v-for="(_, idx) in api.value"
              :key="idx"
              :index="idx"
              :data-invalid="invalid ? '' : undefined"
              :data-readonly="readOnly ? '' : undefined"
              :aria-invalid="invalid || undefined"
              :aria-readonly="readOnly || undefined"
              :class="cn(sliderThumbCVA({ intent, size, invalid }), ui?.thumb)"
            >
              <slot name="dragging-indicator" :index="idx" :value="api.value[idx]">
                <ArkSlider.DraggingIndicator
                  :class="cn(sliderDraggingIndicatorCVA({ intent, size }), ui?.draggingIndicator)"
                >
                  {{ formatFn(api.value[idx] ?? 0, idx) }}
                  <span
                    :data-orientation="orientation ?? 'horizontal'"
                    :class="cn(sliderDraggingIndicatorArrowCVA({ intent, size }))"
                    aria-hidden="true"
                  />
                </ArkSlider.DraggingIndicator>
              </slot>
              <ArkSlider.HiddenInput />
            </ArkSlider.Thumb>
          </ArkSlider.Control>

          <ArkSlider.MarkerGroup
            v-if="marks.length > 0"
            :class="cn(sliderMarkerGroupCVA({ orientation }), ui?.markerGroup)"
          >
            <ArkSlider.Marker
              v-for="markValue in marks"
              :key="markValue"
              :value="markValue"
              :class="cn(sliderMarkerCVA({ intent, size }), ui?.marker)"
              :data-is-range="api.value?.length === 2"
            >
              <slot name="marker" :value="markValue">
                {{ markValue }}
              </slot>
            </ArkSlider.Marker>
          </ArkSlider.MarkerGroup>
        </div>

        <slot :api="api" />
      </ArkSlider.Context>
    </component>
  </UIFormField>
</template>
