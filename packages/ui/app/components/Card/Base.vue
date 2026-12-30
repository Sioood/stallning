<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '../../utils/cn'

import type { ClassValue } from 'vue'
import type {
  CardIntent,
  CardSize,
  CardVariant,
  UICardBaseSlots,
} from '~/utils/Components/Card/context'

const cardFrameCVA = cva(
  'relative isolate flex w-full flex-col rounded-xs bg-neutral-surface text-neutral-text focus-within:focus-ring',
  {
    compoundVariants: [
      { class: 'border border-neutral-border-frame', intent: 'neutral', variant: 'default' },
      { class: 'border border-primary-border-frame', intent: 'primary', variant: 'default' },
      { class: 'border border-secondary-border-frame', intent: 'secondary', variant: 'default' },
      { class: 'border border-accent-border-frame', intent: 'accent', variant: 'default' },
      {
        class: 'border border-neutral-border-subtle',
        intent: 'neutral',
        variant: 'subtle',
      },
      {
        class: 'border border-primary-border-subtle',
        intent: 'primary',
        variant: 'subtle',
      },
      {
        class: 'border border-secondary-border-subtle',
        intent: 'secondary',
        variant: 'subtle',
      },
      {
        class: 'border border-accent-border-subtle',
        intent: 'accent',
        variant: 'subtle',
      },
      { class: 'border-2 border-neutral-border-strong', intent: 'neutral', variant: 'strong' },
      { class: 'border-2 border-primary-border-strong', intent: 'primary', variant: 'strong' },
      { class: 'border-2 border-secondary-border-strong', intent: 'secondary', variant: 'strong' },
      { class: 'border-2 border-accent-border-strong', intent: 'accent', variant: 'strong' },
      { class: 'border border-neutral-border-inverse', intent: 'neutral', variant: 'inverse' },
      { class: 'border border-primary-border-inverse', intent: 'primary', variant: 'inverse' },
      { class: 'border border-secondary-border-inverse', intent: 'secondary', variant: 'inverse' },
      { class: 'border border-accent-border-inverse', intent: 'accent', variant: 'inverse' },
    ],
    variants: {
      intent: {
        accent: '',
        neutral: '',
        primary: '',
        secondary: '',
      } satisfies Record<CardIntent, string>,
      variant: {
        default: '',
        inverse: 'bg-neutral-surface-inverse text-neutral-text-inverse',
        strong: '',
        subtle: '',
      } satisfies Record<CardVariant, string>,
    },
  },
)

const cardCVA = cva('', {
  compoundVariants: [
    /** default */
    {
      class: 'border-neutral-border-frame bg-neutral-surface text-neutral-text',
      intent: 'neutral',
      variant: 'default',
    },
    {
      class: 'border-primary-border-frame bg-primary-surface text-primary-text',
      intent: 'primary',
      variant: 'default',
    },
    {
      class: 'border-secondary-border-frame bg-secondary-surface text-secondary-text',
      intent: 'secondary',
      variant: 'default',
    },
    {
      class: 'border-accent-border-frame bg-accent-surface text-accent-text',
      intent: 'accent',
      variant: 'default',
    },
    /** subtle */
    {
      class: 'border-accent-border-subtle bg-accent-surface-subtle text-accent-text-subtle',
      intent: 'accent',
      variant: 'subtle',
    },
    {
      class: 'border-neutral-border-subtle bg-neutral-surface-subtle text-neutral-text-subtle',
      intent: 'neutral',
      variant: 'subtle',
    },
    {
      class: 'border-primary-border-subtle bg-primary-surface-subtle text-primary-text-subtle',
      intent: 'primary',
      variant: 'subtle',
    },
    {
      class:
        'border-secondary-border-subtle bg-secondary-surface-subtle text-secondary-text-subtle',
      intent: 'secondary',
      variant: 'subtle',
    },
    {
      class: 'border-accent-border-subtle bg-accent-surface-subtle text-accent-text-subtle',
      intent: 'accent',
      variant: 'subtle',
    },
    /** strong */
    {
      class: 'border-neutral-border-strong bg-neutral-surface text-neutral-text',
      intent: 'neutral',
      variant: 'strong',
    },
    {
      class: 'border-primary-border-strong bg-primary-surface text-primary-text',
      intent: 'primary',
      variant: 'strong',
    },
    {
      class: 'border-secondary-border-strong bg-secondary-surface text-secondary-text',
      intent: 'secondary',
      variant: 'strong',
    },
    {
      class: 'border-accent-border-strong bg-accent-surface text-accent-text',
      intent: 'accent',
      variant: 'strong',
    },
    /** inverse */
    {
      class: 'border-neutral-border-inverse bg-neutral-surface-inverse text-neutral-text-inverse',
      intent: 'neutral',
      variant: 'inverse',
    },
    {
      class: 'border-primary-border-inverse bg-primary-surface-inverse text-primary-text-inverse',
      intent: 'primary',
      variant: 'inverse',
    },
    {
      class:
        'border-secondary-border-inverse bg-secondary-surface-inverse text-secondary-text-inverse',
      intent: 'secondary',
      variant: 'inverse',
    },
    {
      class: 'border-accent-border-inverse bg-accent-surface-inverse text-accent-text-inverse',
      intent: 'accent',
      variant: 'inverse',
    },
  ],
  variants: {
    intent: {
      accent: '',
      neutral: '',
      primary: '',
      secondary: '',
    } satisfies Record<CardIntent, string>,

    size: {
      lg: 'px-7 py-6',
      md: 'px-5 py-4',
      sm: 'px-4 py-3',
    } satisfies Record<CardSize, string>,
    variant: {
      default: '',
      inverse: '',
      strong: '',
      subtle: '',
    } satisfies Record<CardVariant, string>,
  },
})

const cardHeaderFooterCVA = cva('', {
  compoundVariants: [
    /** default */
    {
      class: 'border-neutral-border-frame bg-neutral-surface text-neutral-text',
      intent: 'neutral',
      variant: 'default',
    },
    {
      class: 'border-primary-border-frame bg-primary-surface text-primary-text',
      intent: 'primary',
      variant: 'default',
    },
    {
      class: 'border-secondary-border-frame bg-secondary-surface text-secondary-text',
      intent: 'secondary',
      variant: 'default',
    },
    {
      class: 'border-accent-border-frame bg-accent-surface text-accent-text',
      intent: 'accent',
      variant: 'default',
    },
    /** subtle */
    {
      class: 'border-accent-border-subtle bg-accent-surface text-accent-text',
      intent: 'accent',
      variant: 'subtle',
    },
    {
      class: 'border-neutral-border-subtle bg-neutral-surface text-neutral-text',
      intent: 'neutral',
      variant: 'subtle',
    },
    {
      class: 'border-primary-border-subtle bg-primary-surface text-primary-text',
      intent: 'primary',
      variant: 'subtle',
    },
    {
      class: 'border-secondary-border-subtle bg-secondary-surface text-secondary-text',
      intent: 'secondary',
      variant: 'subtle',
    },
    {
      class: 'border-accent-border-subtle bg-accent-surface text-accent-text',
      intent: 'accent',
      variant: 'subtle',
    },
    /** strong */
    {
      class: 'border-neutral-border-strong bg-neutral-surface text-neutral-text',
      intent: 'neutral',
      variant: 'strong',
    },
    {
      class: 'border-primary-border-strong bg-primary-surface text-primary-text',
      intent: 'primary',
      variant: 'strong',
    },
    {
      class: 'border-secondary-border-strong bg-secondary-surface text-secondary-text',
      intent: 'secondary',
      variant: 'strong',
    },
    {
      class: 'border-accent-border-strong bg-accent-surface text-accent-text',
      intent: 'accent',
      variant: 'strong',
    },
    /** inverse */
    {
      class: 'border-neutral-border-inverse bg-neutral-surface-inverse text-neutral-text-inverse',
      intent: 'neutral',
      variant: 'inverse',
    },
    {
      class: 'border-primary-border-inverse bg-primary-surface-inverse text-primary-text-inverse',
      intent: 'primary',
      variant: 'inverse',
    },
    {
      class:
        'border-secondary-border-inverse bg-secondary-surface-inverse text-secondary-text-inverse',
      intent: 'secondary',
      variant: 'inverse',
    },
    {
      class: 'border-accent-border-inverse bg-accent-surface-inverse text-accent-text-inverse',
      intent: 'accent',
      variant: 'inverse',
    },
  ],
  variants: {
    intent: {
      accent: '',
      neutral: '',
      primary: '',
      secondary: '',
    } satisfies Record<CardIntent, string>,

    size: {
      lg: 'px-7 py-3',
      md: 'px-5 py-3',
      sm: 'px-4 py-2',
    } satisfies Record<CardSize, string>,
    variant: {
      default: '',
      inverse: '',
      strong: '',
      subtle: '',
    } satisfies Record<CardVariant, string>,
  },
})

type CardCVAProps = VariantProps<typeof cardCVA>

export interface CardBaseProps {
  variant?: CardCVAProps['variant']
  intent?: CardCVAProps['intent']
  size?: CardCVAProps['size']
  ui?: Partial<UICardBaseSlots>
}

defineOptions({ inheritAttrs: false })

withDefaults(defineProps<CardBaseProps>(), {
  intent: 'primary',
  size: 'md',
  ui: undefined,
  variant: 'default',
})

const attrs = useAttrs()

const bodyAttrs = computed(() => {
  const { class: _class, ...rest } = attrs
  return rest
})
</script>

<template>
  <div data-slot="card" :class="cn(cardFrameCVA({ variant, intent }), ui?.root)">
    <div
      v-if="$slots.header"
      :class="
        cn(
          'card-header flex min-w-0 items-center gap-3 rounded-t-xs border-b border-neutral-border-frame bg-neutral-surface-subtle font-mono text-xs font-medium tracking-widest uppercase',
          cardHeaderFooterCVA({ variant, intent, size }),
          ui?.header,
        )
      "
    >
      <slot name="header" />
    </div>
    <div
      v-bind="bodyAttrs"
      :class="
        cn(
          'card-body min-w-0 break-words',
          {
            'rounded-t-xs': !$slots.header,
            'rounded-b-xs': !$slots.footer,
          },
          cardCVA({ variant, intent, size }),
          ui?.body,
          ui?.content,
          attrs.class as ClassValue,
        )
      "
    >
      <slot />
    </div>
    <div
      v-if="$slots.footer"
      :class="
        cn(
          'card-footer flex min-w-0 items-center gap-3 rounded-b-xs border-t border-neutral-border-frame bg-neutral-surface-subtle font-mono text-xs font-medium tracking-widest uppercase',
          cardHeaderFooterCVA({ variant, intent, size }),
          ui?.footer,
        )
      "
    >
      <slot name="footer" />
    </div>
  </div>
</template>
