<script setup lang="ts">
import { useRuntimeConfig } from '#app'
import { cva } from 'class-variance-authority'
import { mergeProps, useAttrs } from 'vue'

import type { NuxtLinkProps } from '#app'
import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

type linkIntent = 'primary' | 'secondary' | 'accent' | 'info' | 'warning' | 'error' | 'neutral'
type linkVariant = 'default' | 'ghost'

const linkCVA = cva(
  'w-fit decoration-1 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-text motion-reduce:transition-none',
  {
    variants: {
      intent: {
        accent: 'text-accent-text',
        error: 'text-error-text',
        info: 'text-info-text',
        neutral: 'text-neutral-text',
        primary: 'text-primary-text',
        secondary: 'text-secondary-text',
        warning: 'text-warning-text',
      } satisfies Record<linkIntent, string>,
      variant: {
        default: 'underline',
        ghost: 'decoration-transparent hover:underline focus-visible:underline',
      } satisfies Record<linkVariant, string>,
    },
  },
)

interface LinkProps extends /* @vue-ignore */ Omit<NuxtLinkProps, 'custom'> {
  to?: NuxtLinkProps['to']
  external?: boolean
  target?: string
  rel?: string
  custom?: boolean
  styled?: boolean
  intent?: linkIntent
  variant?: linkVariant
  ui?: {
    root?: ClassValue
  }
}

const props = withDefaults(defineProps<LinkProps>(), {
  custom: false,
  intent: 'accent',
  rel: undefined,
  styled: true,
  target: undefined,
  to: undefined,
  ui: undefined,
  variant: 'default',
})
const config = useRuntimeConfig()

const isExternal = computed(() => {
  if (props.external) return true
  const url = props.to?.toString()
  const { siteUrl } = config.public
  if (siteUrl && url?.startsWith(siteUrl)) return false
  return url?.startsWith('http')
})

const linkTarget = computed(() => props.target || (isExternal.value ? '_blank' : undefined))
const linkRel = computed(() => props.rel || (isExternal.value ? 'noopener noreferrer' : undefined))

const linkClass = computed(() =>
  cn(
    props.styled
      ? cn(linkCVA({ intent: props.intent, variant: props.variant }), props.ui?.root)
      : cn(props.ui?.root),
  ),
)

const href = computed(() => {
  const { to } = props
  if (typeof to === 'string') return to
  return to?.toString() ?? ''
})

const attrs = useAttrs()
const internalProps = new Set(['custom', 'external', 'intent', 'styled', 'ui', 'variant'])

const nuxtLinkProps = computed(() => {
  const forwardable: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(props)) {
    if (internalProps.has(key)) continue
    forwardable[key] = value
  }
  return forwardable
})

const externalAttrs = computed(() =>
  mergeProps(attrs, {
    class: linkClass.value,
    href: href.value,
    rel: linkRel.value,
    target: linkTarget.value,
  }),
)

const linkAttrs = computed(() =>
  mergeProps(nuxtLinkProps.value, attrs, {
    class: linkClass.value,
    rel: linkRel.value,
    target: linkTarget.value,
  }),
)

const customSlotAttrs = computed(() =>
  mergeProps(props, attrs, {
    class: linkClass.value,
    rel: linkRel.value,
    target: linkTarget.value,
  }),
)
</script>

<template>
  <a v-if="isExternal && !props.custom" v-bind="externalAttrs">
    <slot>{{ to }}</slot>
  </a>
  <nuxt-link v-else-if="!props.custom" v-bind="linkAttrs">
    <slot>{{ to }}</slot>
  </nuxt-link>
  <slot v-else v-bind="customSlotAttrs">
    <span :class="linkClass">{{ to }}</span>
  </slot>
</template>
