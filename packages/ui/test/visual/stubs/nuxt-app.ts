import type { AnchorHTMLAttributes } from 'vue'

export function useRuntimeConfig() {
  return { public: { siteUrl: '' } }
}

export type NuxtLinkProps = AnchorHTMLAttributes & {
  to?: string | Record<string, unknown>
  href?: string
  external?: boolean
  target?: string
  rel?: string
  custom?: boolean
}
