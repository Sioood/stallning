<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority'
import { mergeProps, type ClassValue, type ComponentPublicInstance } from 'vue'

import {
  useComponentIcons,
  type UseComponentIconsProps,
  type ComponentState,
} from '~ui/app/composables/useComponentIcons'
import { cn } from '~ui/app/utils/cn'
import { pick } from '~ui/app/utils/object'

import { buttonCVA as button } from '~/utils/Components/Button/variants'

import Link from './Link.vue'

import type { NuxtLinkProps } from '#app'

defineOptions({ inheritAttrs: false })

type ButtonCVAProps = VariantProps<typeof button>

const buttonIconCVA = cva('shrink-0', {
  variants: {
    size: {
      lg: 'size-4',
      md: 'size-3',
      sm: 'size-2.5',
    },
  },
})

export interface UIButtonSlots {
  root?: ClassValue
  leadingIcon?: ClassValue
  trailingIcon?: ClassValue
}

export interface ButtonProps extends /* @vue-ignore */ NuxtLinkProps, UseComponentIconsProps {
  to?: NuxtLinkProps['to']
  /**
   * text to display in the button
   * used if no slot is provided
   */
  text?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  variant?: ButtonCVAProps['variant']
  intent?: ButtonCVAProps['intent']
  size?: ButtonCVAProps['size']
  handleLoadingState?: boolean
  state?: ComponentState
  /** Receives the DOM click event when provided (Ark/Radix triggers pass `MouseEvent`). */
  onClick?: (event?: MouseEvent) => void | Promise<void>
  autoResetDelay?: number
  onStateChange?: (state: ComponentState) => void
  ui?: Partial<UIButtonSlots>
}

export interface UIButtonExpose {
  getControlElement: () => HTMLElement | null
  focus: () => void
}

const props = withDefaults(defineProps<ButtonProps>(), {
  autoResetDelay: 3500,
  disabled: false,
  handleLoadingState: false,
  intent: 'primary',
  onClick: undefined,
  onStateChange: undefined,
  size: 'md',
  state: 'default',
  text: '',
  to: undefined,
  type: 'button',
  ui: undefined,
  variant: 'default',
})

const internalState = ref<ComponentState>(props.state || 'default')

const effectiveState = computed(() => internalState.value || props.state)

const propsWithState = computed(() => ({ ...props, state: effectiveState.value }))

const { isLeading, isTrailing, leadingIconName, trailingIconName, shouldAnimate } =
  useComponentIcons(propsWithState)

const iconClass = (slotClass: ClassValue | undefined) =>
  cn(
    buttonIconCVA({ size: props.size }),
    { 'motion-safe:animate-spin': shouldAnimate.value },
    slotClass,
  )

const linkProps = computed(() => pick(props, ['external', 'rel', 'target', 'to'] as const))

const isLink = computed(() => Boolean(props.to && !props.disabled))

const attrs = useAttrs()

const rootClass = computed(() =>
  cn(
    button({
      disabled: props.disabled || effectiveState.value !== 'default',
      intent: ['success', 'error'].includes(effectiveState.value)
        ? (effectiveState.value as 'success' | 'error')
        : props.intent,
      size: props.size,
      variant: props.variant,
    }),
    'rounded-[1px] focus-visible:focus-ring focus-visible:max-sm:outline-2! focus-visible:max-sm:outline-offset-2! focus-visible:max-sm:outline-primary-border-strong! focus-visible:max-sm:outline-solid! focus-visible:forced-colors:[outline:2px_solid_Highlight]! focus-visible:forced-colors:outline-offset-2',
    {
      lg: 'min-h-12 gap-2 px-4',
      md: 'min-h-10 gap-2 px-3',
      sm: 'min-h-8 gap-1 px-2',
    }[props.size ?? 'md'],
    {
      'active:border-primary-border-subtle-active!':
        props.variant === 'subtle' && props.intent === 'primary',
      'active:border-secondary-border-subtle-active!':
        props.variant === 'subtle' && props.intent === 'secondary',
      'border-neutral-border': props.variant === 'subtle' && props.intent === 'primary',
      'hover:border-primary-border!': props.variant === 'subtle' && props.intent === 'primary',
    },
    props.variant === 'subtle' && props.intent === 'secondary'
      ? 'border-secondary-border hover:border-secondary-border! hover:dark:border-primary-border! hover:active:dark:border-secondary-border-subtle-active!'
      : undefined,
    attrs.class as ClassValue,
    props.ui?.root,
  ),
)

const buttonRootAttrs = computed(() => {
  const { class: _cls, ...rest } = attrs as Record<string, unknown> & { class?: unknown }
  return rest
})

const linkRootProps = computed(() => ({
  ...buttonRootAttrs.value,
  ...linkProps.value,
  styled: false,
  ui: { root: rootClass.value },
}))

const handleClick = async (event: MouseEvent) => {
  if (!props.onClick || props.to || internalState.value !== 'default' || props.disabled) return

  if (!props.handleLoadingState) {
    await Promise.resolve(props.onClick(event))
    return
  }

  internalState.value = 'loading'
  props.onStateChange?.('loading')
  try {
    await props.onClick(event)

    internalState.value = 'success'
    props.onStateChange?.('success')
  } catch {
    internalState.value = 'error'
    props.onStateChange?.('error')
  }

  if (
    props.autoResetDelay &&
    (internalState.value === 'success' || internalState.value === 'error')
  ) {
    setTimeout(() => {
      internalState.value = 'default'
      props.onStateChange?.('default')
    }, props.autoResetDelay)
  }
}

const rootRef = ref<ComponentPublicInstance | HTMLElement | null>(null)

const controlElement = computed((): HTMLElement | null => {
  const r = rootRef.value
  if (!r) return null
  if (r instanceof HTMLElement) return r
  const el = (r as ComponentPublicInstance).$el
  return el instanceof HTMLElement ? el : null
})

defineExpose({
  focus: (): void => {
    controlElement.value?.focus()
  },
  getControlElement: (): HTMLElement | null => controlElement.value,
} satisfies UIButtonExpose)
</script>

<template>
  <component
    :is="isLink ? Link : 'button'"
    ref="rootRef"
    v-bind="
      isLink
        ? linkRootProps
        : mergeProps(buttonRootAttrs, {
            'aria-busy': effectiveState === 'loading' ? 'true' : attrs['aria-busy'],
            disabled: props.disabled || effectiveState === 'loading',
            onClick: handleClick,
            type,
          })
    "
    :class="isLink ? undefined : rootClass"
  >
    <Icon v-if="isLeading" :name="leadingIconName" :class="iconClass(ui?.leadingIcon)" />
    <slot>
      {{ text }}
    </slot>
    <Icon v-if="isTrailing" :name="trailingIconName" :class="iconClass(ui?.trailingIcon)" />
  </component>
</template>
