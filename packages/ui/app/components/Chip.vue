<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { cn } from '../utils/cn'
import { intentVariants } from '../utils/Components/Intent/variants'

import type { UseComponentIconsProps } from '@/composables/useComponentIcons'
import type { ClassValue } from 'vue'

type ChipIntent =
  | 'neutral'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'purple'
  | 'pink'
  | 'gray'
type ChipSize = 'sm' | 'md' | 'lg'

const chipCVA = cva(
  'group inline-flex min-w-0 items-center justify-center border leading-tight font-medium transition-[background-color,border-color,transform] duration-150 ease-out motion-reduce:transition-none',
  {
    compoundVariants: [
      {
        class:
          'cursor-pointer hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-text',
        disabled: false,
        onIconAction: false,
      },
      {
        class: 'cursor-not-allowed opacity-50',
        disabled: true,
        onIconAction: false,
      },
      { actionKind: 'button', class: 'pl-5.5', size: 'sm' },
      { actionKind: 'button', class: 'pl-6', size: 'md' },
      { actionKind: 'button', class: 'pl-6', size: 'lg' },
      { actionKind: 'icon', class: 'pl-2', size: 'sm' },
      { actionKind: 'icon', class: 'pl-3', size: 'md' },
      { actionKind: 'icon', class: 'pl-4', size: 'lg' },
      { actionKind: 'none', class: 'pl-1', size: 'sm' },
      { actionKind: 'none', class: 'pl-1.5', size: 'md' },
      { actionKind: 'none', class: 'pl-2', size: 'lg' },
    ],
    variants: {
      actionKind: {
        button: '',
        icon: '',
        none: '',
      },
      disabled: {
        false: '',
        true: '',
      },
      intent: {
        accent:
          'border-accent-border bg-accent-fill hover:border-accent-border-hover hover:bg-accent-fill-hover active:border-accent-border-hover active:bg-accent-fill-hover disabled:pointer-events-none disabled:opacity-40',
        blue: 'border-blue-border bg-blue-fill hover:border-blue-border-hover hover:bg-blue-fill-hover active:border-blue-border-hover active:bg-blue-fill-hover disabled:pointer-events-none disabled:opacity-40',
        error:
          'border-error-border bg-error-fill hover:border-error-border-hover hover:bg-error-fill-hover active:border-error-border-hover active:bg-error-fill-hover disabled:pointer-events-none disabled:opacity-40',
        gray: 'border-neutral-border bg-neutral-fill hover:border-neutral-border-hover hover:bg-neutral-fill-hover active:border-neutral-border-hover active:bg-neutral-fill-hover disabled:pointer-events-none disabled:opacity-40',
        green:
          'border-green-border bg-green-fill hover:border-green-border-hover hover:bg-green-fill-hover active:border-green-border-hover active:bg-green-fill-hover disabled:pointer-events-none disabled:opacity-40',
        info: 'border-info-border bg-info-fill hover:border-info-border-hover hover:bg-info-fill-hover active:border-info-border-hover active:bg-info-fill-hover disabled:pointer-events-none disabled:opacity-40',
        neutral:
          'border-neutral-border bg-neutral-fill disabled:pointer-events-none disabled:opacity-40',
        orange:
          'border-orange-border bg-orange-fill hover:border-orange-border-hover hover:bg-orange-fill-hover active:border-orange-border-hover active:bg-orange-fill-hover disabled:pointer-events-none disabled:opacity-40',
        pink: 'border-pink-border bg-pink-fill hover:border-pink-border-hover hover:bg-pink-fill-hover active:border-pink-border-hover active:bg-pink-fill-hover disabled:pointer-events-none disabled:opacity-40',
        primary:
          'border-primary-border bg-primary-fill hover:border-primary-border-hover hover:bg-primary-fill-hover active:border-primary-border-hover active:bg-primary-fill-hover disabled:pointer-events-none disabled:opacity-40',
        purple:
          'border-purple-border bg-purple-fill hover:border-purple-border-hover hover:bg-purple-fill-hover active:border-purple-border-hover active:bg-purple-fill-hover disabled:pointer-events-none disabled:opacity-40',
        red: 'border-red-border bg-red-fill hover:border-red-border-hover hover:bg-red-fill-hover active:border-red-border-hover active:bg-red-fill-hover disabled:pointer-events-none disabled:opacity-40',
        secondary:
          'border-secondary-border bg-secondary-fill hover:border-secondary-border-hover hover:bg-secondary-fill-hover active:border-secondary-border-hover active:bg-secondary-fill-hover disabled:pointer-events-none disabled:opacity-40',
        success:
          'border-success-border bg-success-fill hover:border-success-border-hover hover:bg-success-fill-hover active:border-success-border-hover active:bg-success-fill-hover disabled:pointer-events-none disabled:opacity-40',
        warning:
          'border-warning-border bg-warning-fill hover:border-warning-border-hover hover:bg-warning-fill-hover active:border-warning-border-hover active:bg-warning-fill-hover disabled:pointer-events-none disabled:opacity-40',
        yellow:
          'border-yellow-border bg-yellow-fill hover:border-yellow-border-hover hover:bg-yellow-fill-hover active:border-yellow-border-hover active:bg-yellow-fill-hover disabled:pointer-events-none disabled:opacity-40',
      } satisfies Record<ChipIntent, string>,
      onIconAction: {
        false: '',
        true: '',
      },
      size: {
        lg: 'gap-2 rounded-full py-2 pr-2',
        md: 'gap-1.5 rounded-full py-1.5 pr-1.5',
        sm: 'gap-1 rounded-full py-1 pr-1',
      } satisfies Record<ChipSize, string>,
    },
  },
)

type ChipCVAProps = VariantProps<typeof chipCVA>

const chipIconCVA = cva('', {
  variants: {
    intent: {
      accent: 'text-accent-on-fill',
      blue: 'text-blue-on-fill',
      error: 'text-error-on-fill',
      gray: 'text-neutral-on-fill',
      green: 'text-green-on-fill',
      info: 'text-info-on-fill',
      neutral: 'text-neutral-on-fill',
      orange: 'text-orange-on-fill',
      pink: 'text-pink-on-fill',
      primary: 'text-primary-on-fill',
      purple: 'text-purple-on-fill',
      red: 'text-red-on-fill',
      secondary: 'text-secondary-on-fill',
      success: 'text-success-on-fill',
      warning: 'text-warning-on-fill',
      yellow: 'text-yellow-on-fill',
    } satisfies Record<ChipIntent, string>,
    size: {
      lg: 'size-4',
      md: 'size-3',
      sm: 'size-2.5',
    } satisfies Record<ChipSize, string>,
  },
})

const chipActionButtonCVA = cva(
  'inline-flex shrink-0 items-center justify-center rounded-full text-current transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-text disabled:cursor-not-allowed disabled:opacity-60 hover:dark:bg-white/10',
  {
    variants: {
      size: {
        lg: 'size-4 min-h-6 min-w-6',
        md: 'size-3 min-h-6 min-w-6',
        sm: 'size-2.5 min-h-6 min-w-6',
      } satisfies Record<ChipSize, string>,
    },
  },
)

const chipActionIconCVA = cva('', {
  compoundVariants: [
    {
      class: 'cursor-pointer',
      disabled: false,
      onIconAction: true,
    },
    {
      class: 'cursor-not-allowed opacity-50',
      disabled: true,
      onIconAction: true,
    },
  ],
  variants: {
    disabled: {
      false: '',
      true: '',
    },
    onIconAction: {
      false: '',
      true: '',
    },
  },
})

const chipLabelCVA = cva('leading-tight select-none', {
  variants: {
    intent: {
      accent: 'text-accent-on-fill',
      blue: 'text-blue-on-fill',
      error: 'text-error-on-fill',
      gray: 'text-neutral-on-fill',
      green: 'text-green-on-fill',
      info: 'text-info-on-fill',
      neutral: 'text-neutral-on-fill',
      orange: 'text-orange-on-fill',
      pink: 'text-pink-on-fill',
      primary: 'text-primary-on-fill',
      purple: 'text-purple-on-fill',
      red: 'text-red-on-fill',
      secondary: 'text-secondary-on-fill',
      success: 'text-success-on-fill',
      warning: 'text-warning-on-fill',
      yellow: 'text-yellow-on-fill',
    } satisfies Record<ChipIntent, string>,
    size: {
      lg: 'txt-base',
      md: 'txt-caption',
      sm: 'txt-small',
    } satisfies Record<ChipSize, string>,
  },
})

interface UIChipSlots {
  root?: ClassValue
  label?: ClassValue
  icon?: ClassValue
  actionIcon?: ClassValue
}

interface ChipProps extends UseComponentIconsProps {
  /** Action icon; `null` renders a chip without an action icon. */
  actionIcon?: 'tabler:x' | 'tabler:plus' | null
  disabled?: boolean
  intent?: ChipCVAProps['intent']
  label?: string
  onClick?: () => Promise<void> | void
  onIconAction?: boolean
  size?: ChipCVAProps['size']
  ui?: Partial<UIChipSlots>
}

const props = withDefaults(defineProps<ChipProps>(), {
  actionIcon: 'tabler:x',
  disabled: false,
  intent: 'primary',
  label: '',
  onClick: undefined,
  onIconAction: true,
  size: 'md',
  ui: undefined,
})

const { iconName } = useComponentIcons(() => ({ mode: 'single', ...props }))
const { t, te } = useI18n()

const actionAriaLabel = computed(() => {
  const fallback = `${props.label || 'Chip'} action`
  return te('chip.action') ? t('chip.action', { label: props.label || 'Chip' }) : fallback
})

const actionKind = computed(() => {
  if (!props.actionIcon) return 'none'
  return props.onIconAction ? 'button' : 'icon'
})

const handleClick = async () => {
  if (props.disabled || !props.onClick) return
  await props.onClick()
}

const handleRootKeydown = (event: KeyboardEvent) => {
  if (props.onIconAction || props.disabled || !props.onClick) return

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    void handleClick()
  }
}
</script>

<template>
  <div
    :class="
      cn(
        chipCVA({ actionKind: actionKind, intent, size, disabled, onIconAction }),
        intentVariants[intent].chipFill,
        ui?.root,
      )
    "
    :role="!onIconAction && onClick ? 'button' : undefined"
    :tabindex="!onIconAction && onClick && !disabled ? 0 : undefined"
    :aria-disabled="!onIconAction && onClick ? disabled : undefined"
    @click="onIconAction ? undefined : handleClick()"
    @keydown="handleRootKeydown"
  >
    <Icon
      v-if="iconName"
      :name="iconName"
      :class="cn(chipIconCVA({ intent, size }), intentVariants[intent].chipForeground, ui?.icon)"
    />
    <slot>
      <span
        :class="
          cn(chipLabelCVA({ intent, size }), intentVariants[intent].chipForeground, ui?.label)
        "
      >
        {{ label }}
      </span>
    </slot>
    <button
      v-if="actionIcon && onIconAction"
      type="button"
      :class="cn(chipActionButtonCVA({ size }), intentVariants[props.intent].chipForeground)"
      :disabled="disabled"
      :aria-label="actionAriaLabel"
      @click.stop="handleClick()"
    >
      <Icon
        :name="actionIcon"
        :class="
          cn(
            chipIconCVA({ intent, size }),
            intentVariants[intent].chipForeground,
            chipActionIconCVA({ disabled, onIconAction }),
            ui?.actionIcon,
          )
        "
      />
    </button>
    <Icon
      v-else-if="actionIcon"
      :name="actionIcon"
      :class="cn(chipIconCVA({ intent, size }), ui?.actionIcon)"
      aria-hidden="true"
    />
  </div>
</template>
