<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority'

import type { ButtonProps } from './Button.vue'
import type { UseComponentIconsProps } from '@/composables/useComponentIcons'
import type { ClassValue } from 'vue'

type AlertIntent = 'neutral' | 'success' | 'warning' | 'error' | 'info'
type AlertSize = 'md'

const alertRootCVA = cva(
  'relative flex min-w-0 flex-col gap-4 rounded-md border border-l-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:p-5',
  {
    variants: {
      intent: {
        error: 'border-error-border border-l-error-border bg-error-surface-subtle',
        info: 'border-info-border border-l-info-border bg-info-surface-subtle',
        neutral: 'border-neutral-border border-l-neutral-border bg-neutral-surface-subtle',
        success: 'border-success-border border-l-success-border bg-success-surface-subtle',
        warning: 'border-warning-border border-l-warning-border bg-warning-surface-subtle',
      } satisfies Record<AlertIntent, string>,
      size: {
        md: '',
      } satisfies Record<AlertSize, string>,
    },
  },
)

type AlertRootCVAProps = VariantProps<typeof alertRootCVA>

const alertContentCVA = cva(
  'group/content grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1',
  {
    variants: {
      intent: {
        error: 'text-error-text',
        info: 'text-info-text',
        neutral: 'text-neutral-text',
        success: 'text-success-text',
        warning: 'text-warning-text',
      } satisfies Record<AlertIntent, string>,
      size: {
        md: '',
      } satisfies Record<AlertSize, string>,
    },
  },
)

const alertContentIconCVA = cva('mt-0.5 shrink-0', {
  variants: {
    size: {
      md: 'size-5',
    } satisfies Record<AlertSize, string>,
  },
})

const alertTitleCVA = cva('', {
  variants: {
    intent: {
      error: 'text-error-text',
      info: 'text-info-text',
      neutral: 'text-neutral-text',
      success: 'text-success-text',
      warning: 'text-warning-text',
    } satisfies Record<AlertIntent, string>,
    size: {
      md: 'txt-label leading-snug font-semibold',
    } satisfies Record<AlertSize, string>,
  },
})

const alertDescriptionCVA = cva('', {
  variants: {
    intent: {
      error: 'text-error-text-subtle',
      info: 'text-info-text-subtle',
      neutral: 'text-neutral-text-subtle',
      success: 'text-success-text-subtle',
      warning: 'text-warning-text-subtle',
    } satisfies Record<AlertIntent, string>,
    size: {
      md: 'txt-caption leading-relaxed group-has-[>svg]/content:col-start-2',
    } satisfies Record<AlertSize, string>,
  },
})

const alertSlotContentWrapperCVA = cva('', {
  variants: {
    size: {
      md: 'mt-1 group-has-[>svg]/content:col-start-2',
    } satisfies Record<AlertSize, string>,
  },
})

const alertActionsCVA = cva('', {
  variants: {
    size: {
      md: 'flex flex-wrap items-center gap-2 sm:justify-end',
    } satisfies Record<AlertSize, string>,
  },
})

interface UIAlertSlots {
  action: ClassValue
  actions: ClassValue
  close: ClassValue
  content: ClassValue
  description: ClassValue
  icon: ClassValue
  root: ClassValue
  slotContent: ClassValue
  title: ClassValue
}

interface AlertProps extends UseComponentIconsProps {
  icon?: string
  actions?: ButtonProps[]
  closable?: boolean
  description?: string
  intent?: AlertRootCVAProps['intent']
  title: string
  type?: 'info' | 'success' | 'warning' | 'error' | 'neutral'
  size?: AlertRootCVAProps['size']
  ui?: Partial<UIAlertSlots>
}

const visible = defineModel<boolean>('visible', { default: true })

const props = withDefaults(defineProps<AlertProps>(), {
  actions: undefined,
  description: undefined,
  icon: undefined,
  intent: 'neutral',
  size: 'md',
  type: undefined,
  ui: undefined,
})

const { iconName } = useComponentIcons(() => ({ mode: 'single', ...props }))

type AlertType = NonNullable<AlertProps['type']>

const getAlertTypeIcon = (type: AlertType): string => {
  switch (type) {
    case 'neutral':
    case 'info':
      return useSemanticIcons.info
    case 'success':
      return useSemanticIcons.success
    case 'warning':
      return useSemanticIcons.warning
    case 'error':
      return useSemanticIcons.error
    default:
      assertNever(type)
  }
}

const defaultIcon = computed(() => {
  if (props.type) return getAlertTypeIcon(props.type)
  return props.icon
})

const defaultIntent = computed(() => {
  if (props.type) return props.type
  return props.intent
})
</script>

<template>
  <div
    v-if="visible"
    :class="cn(alertRootCVA({ intent: defaultIntent, size }), ui?.root)"
    :role="defaultIntent === 'error' ? 'alert' : 'status'"
  >
    <div
      :class="
        cn(
          alertContentCVA({ intent: defaultIntent, size }),
          iconName || defaultIcon ? 'grid-cols-[auto_minmax(0,1fr)]' : 'grid-cols-1',
          ui?.content,
        )
      "
    >
      <Icon
        v-if="iconName || defaultIcon"
        :name="iconName || defaultIcon!"
        :class="cn(alertContentIconCVA({ size }), ui?.icon)"
      />
      <span :class="cn(alertTitleCVA({ intent: defaultIntent, size }), ui?.title)">{{
        title
      }}</span>
      <div
        v-if="description"
        :class="cn(alertDescriptionCVA({ intent: defaultIntent, size }), ui?.description)"
      >
        {{ description }}
      </div>
      <div v-if="$slots.content" :class="cn(alertSlotContentWrapperCVA({ size }), ui?.slotContent)">
        <slot name="content" />
      </div>
    </div>
    <div v-if="closable || actions?.length" :class="cn(alertActionsCVA({ size }), ui?.actions)">
      <UIButton
        v-if="closable"
        leading-icon="tabler:x"
        variant="ghost"
        size="sm"
        :intent="defaultIntent"
        aria-label="Dismiss alert"
        :ui="{ root: ['size-7', '!min-h-7', 'p-0', ui?.close] }"
        @click="visible = false"
      />
      <UIButton
        v-for="(action, index) in actions"
        :key="index"
        v-bind="action"
        :intent="action.intent || defaultIntent"
        :size="action.size || size"
        :ui="{ root: ['w-fit', ui?.action] }"
      />
    </div>
  </div>
</template>
