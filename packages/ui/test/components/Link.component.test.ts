import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'

import Link from '~ui/app/components/Link.vue'

describe('Link', () => {
  it('renders default slot in custom mode without vue-router', async () => {
    const wrapper = await mountSuspended(Link, {
      props: { custom: true, to: '/' },
      slots: { default: 'Home' },
    })

    expect(wrapper.text()).toContain('Home')
  })

  it('marks external http URLs for target and rel', async () => {
    const wrapper = await mountSuspended(Link, {
      props: { to: 'https://example.com/page' },
      slots: { default: 'External' },
    })

    const anchor = wrapper.find('a')
    expect(anchor.attributes('target')).toBe('_blank')
    expect(anchor.attributes('rel')).toContain('noopener')
  })

  it('forwards attrs to internal links without leaking internal props', async () => {
    const wrapper = await mountSuspended(Link, {
      props: { intent: 'neutral', to: '/team', variant: 'ghost' },
      attrs: {
        'aria-current': 'page',
        'aria-label': 'Team members',
        'data-testid': 'team-link',
      },
      slots: { default: 'Team' },
    })

    const anchor = wrapper.find('a')
    expect(anchor.attributes('aria-current')).toBe('page')
    expect(anchor.attributes('aria-label')).toBe('Team members')
    expect(anchor.attributes('data-testid')).toBe('team-link')
    expect(anchor.attributes('external')).toBeUndefined()
    expect(anchor.attributes('custom')).toBeUndefined()
    expect(anchor.attributes('styled')).toBeUndefined()
    expect(anchor.attributes('intent')).toBeUndefined()
    expect(anchor.attributes('variant')).toBeUndefined()
    expect(anchor.attributes('ui')).toBeUndefined()
  })

  it('forwards attrs to external links without leaking internal props', async () => {
    const wrapper = await mountSuspended(Link, {
      props: { intent: 'primary', to: 'https://example.com/page' },
      attrs: {
        'aria-label': 'Example',
        'data-testid': 'external-link',
      },
      slots: { default: 'External' },
    })

    const anchor = wrapper.find('a')
    expect(anchor.attributes('aria-label')).toBe('Example')
    expect(anchor.attributes('data-testid')).toBe('external-link')
    expect(anchor.attributes('external')).toBeUndefined()
    expect(anchor.attributes('styled')).toBeUndefined()
    expect(anchor.attributes('intent')).toBeUndefined()
    expect(anchor.attributes('ui')).toBeUndefined()
  })

  it('exposes a focus-visible underline on the ghost variant', async () => {
    const wrapper = await mountSuspended(Link, {
      props: { intent: 'neutral', to: '/team', variant: 'ghost' },
      slots: { default: 'Team' },
    })

    const anchor = wrapper.find('a')
    expect(anchor.classes()).toContain('focus-visible:underline')
    expect(anchor.classes()).toContain('decoration-transparent')
  })

  it('forwards attrs to custom slot bindings', async () => {
    const wrapper = await mountSuspended(Link, {
      props: { custom: true, to: '/team' },
      attrs: {
        'aria-current': 'page',
        'data-testid': 'custom-link',
      },
      slots: {
        default: `<template #default="linkProps">
          <a v-bind="linkProps" data-custom>Team</a>
        </template>`,
      },
    })

    expect(wrapper.find('a').attributes('aria-current')).toBe('page')
    expect(wrapper.find('a').attributes('data-testid')).toBe('custom-link')
  })
})
