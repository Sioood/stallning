<script setup lang="ts">
import { cva } from 'class-variance-authority'
import { useAttrs } from 'vue'

import { cn } from '../../utils/cn'
import { pick } from '../../utils/object'

import type { CardBaseProps } from './Base.vue'
import type { UseComponentIconsProps } from '../../composables/useComponentIcons'
import type {
  CardIntent,
  CardSize,
  UICardBaseSlots,
  UICardSlots,
} from '~/utils/Components/Card/context'

const CardBodyHeaderCVA = cva(
  'flex w-full min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-xs font-medium tracking-widest uppercase',
  {
    variants: {
      intent: {
        accent: 'text-accent-text-subtle',
        neutral: 'text-neutral-text-subtle',
        primary: 'text-primary-text-subtle',
        secondary: 'text-secondary-text-subtle',
      } as const satisfies Record<CardIntent, string>,
      size: {
        lg: 'mb-2 gap-3',
        md: 'mb-1.5 gap-2',
        sm: 'mb-1 gap-1',
      } as const satisfies Record<CardSize, string>,
    },
  },
)

const CardIconCVA = cva('', {
  variants: {
    intent: {
      accent: 'text-accent-text-subtle',
      neutral: 'text-neutral-text-subtle',
      primary: 'text-primary-text-subtle',
      secondary: 'text-secondary-text-subtle',
    } as const satisfies Record<CardIntent, string>,
    size: {
      lg: 'size-8',
      md: 'size-6',
      sm: 'size-4',
    } as const satisfies Record<CardSize, string>,
  },
})

const CardBodyCVA = cva('flex flex-col', {
  variants: {
    intent: {
      accent: '',
      neutral: '',
      primary: '',
      secondary: '',
    } as const satisfies Record<CardIntent, string>,
    size: {
      lg: 'gap-5',
      md: 'gap-4',
      sm: 'gap-3',
    } as const satisfies Record<CardSize, string>,
  },
})

const CardBodyTitleDescriptionWrapperCVA = cva('flex flex-col', {
  variants: {
    size: {
      lg: 'gap-2',
      md: 'gap-1',
      sm: 'gap-0.5',
    } as const satisfies Record<CardSize, string>,
  },
})

const CardBodyTitleCVA = cva('', {
  variants: {
    intent: {
      accent: 'text-accent-text',
      neutral: 'text-neutral-text',
      primary: 'text-primary-text',
      secondary: 'text-secondary-text',
    } as const satisfies Record<CardIntent, string>,
    size: {
      lg: 'txt-h3',
      md: 'txt-h4',
      sm: 'txt-h5',
    } as const satisfies Record<CardSize, string>,
  },
})

const CardBodyDescriptionCVA = cva('', {
  variants: {
    intent: {
      accent: 'text-accent-text',
      neutral: 'text-neutral-text',
      primary: 'text-primary-text',
      secondary: 'text-secondary-text',
    } as const satisfies Record<CardIntent, string>,
    size: {
      lg: 'txt-base text-neutral-text-subtle',
      md: 'txt-label text-neutral-text-subtle',
      sm: 'txt-caption text-neutral-text-subtle',
    } as const satisfies Record<CardSize, string>,
  },
})

export interface CardProps
  extends /* @vue-ignore */ Omit<CardBaseProps, 'ui'>, UseComponentIconsProps {
  subtitle?: string
  tag?: string
  title?: string
  description?: string
  cardBaseUi?: Partial<UICardBaseSlots>
  elementIntent?: CardIntent
  ui?: UICardSlots
}

const props = withDefaults(defineProps<CardProps>(), {
  cardBaseUi: undefined,
  description: undefined,
  elementIntent: 'accent',
  intent: 'neutral',
  size: 'md',
  subtitle: undefined,
  tag: undefined,
  title: undefined,
  ui: undefined,
})
const attrs = useAttrs()

const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(props)

const cardBaseProps = computed(() => ({
  ...pick(props, ['intent', 'variant', 'size']),
  ui: { ...props.cardBaseUi, body: cn('relative', props.cardBaseUi?.body) },
}))
</script>

<template>
  <UICardBase v-bind="cardBaseProps">
    <template v-if="$slots.header" #header>
      <slot name="header" />
    </template>

    <div :class="cn(CardBodyCVA({ intent, size }), ui?.content)">
      <div
        v-if="subtitle || leadingIconName || trailingIconName || tag"
        :class="cn('card-metadata', CardBodyHeaderCVA({ intent, size }))"
      >
        <Icon
          v-if="isLeading && leadingIconName"
          :name="leadingIconName"
          :class="cn(CardIconCVA({ intent: elementIntent, size }))"
          aria-hidden="true"
        />
        <span class="min-w-0 flex-1 break-words">{{ subtitle }}</span>
        <UIBadge v-if="tag" :label="tag" variant="subtle" :intent="elementIntent" />
        <Icon
          v-if="isTrailing && trailingIconName"
          :name="trailingIconName"
          :class="cn(CardIconCVA({ intent: elementIntent, size }))"
          aria-hidden="true"
        />
      </div>

      <div
        v-if="title || description"
        :class="cn(CardBodyTitleDescriptionWrapperCVA({ size }), ui?.bodyTitleDescriptionWrapper)"
      >
        <h3
          v-if="title"
          :class="
            cn(
              'min-w-0 font-semibold tracking-tight break-words',
              CardBodyTitleCVA({ intent, size }),
              ui?.bodyTitle,
            )
          "
        >
          {{ $te(title) ? $t(title) : title }}
        </h3>
        <p
          v-if="description"
          :class="
            cn(
              'min-w-0 leading-relaxed break-words',
              CardBodyDescriptionCVA({ intent, size }),
              props.variant === 'inverse' || attrs.variant === 'inverse'
                ? 'text-neutral-text-inverse'
                : 'text-neutral-text-subtle',
              ui?.bodyDescription,
            )
          "
        >
          {{ $te(description) ? $t(description) : description }}
        </p>
      </div>

      <slot />
    </div>

    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </UICardBase>
</template>
