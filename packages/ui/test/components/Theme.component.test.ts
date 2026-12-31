import { mountSuspended } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import Theme from '~ui/app/components/Toggle/Theme.vue'

describe('UIToggleTheme', () => {
  beforeEach(() => {
    window.localStorage?.removeItem('vueuse-color-scheme')
    document.documentElement.className = 'light'
  })

  it('updates label and icon on external theme change and cycles from the real current mode', async () => {
    const wrapper = await mountSuspended(Theme)
    const button = wrapper.get('button')
    const icon = () => wrapper.findComponent({ name: 'NuxtIcon' })

    expect(button.attributes('aria-label')).toBe('Thème système (cliquer pour clair)')
    expect(icon().props('name')).toBe('tabler:device-desktop')

    document.documentElement.className = 'dark'
    await vi.waitFor(() => {
      expect(button.attributes('aria-label')).toBe('Thème sombre (cliquer pour système)')
    })
    expect(icon().props('name')).toBe('tabler:moon')

    await button.trigger('click')
    await vi.waitFor(() => {
      expect(button.attributes('aria-label')).toBe('Thème système (cliquer pour clair)')
    })
    expect(icon().props('name')).toBe('tabler:device-desktop')
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await button.trigger('click')
    await vi.waitFor(() => {
      expect(button.attributes('aria-label')).toBe('Thème clair (cliquer pour sombre)')
    })
    expect(icon().props('name')).toBe('tabler:sun')

    await button.trigger('click')
    await vi.waitFor(() => {
      expect(button.attributes('aria-label')).toBe('Thème sombre (cliquer pour système)')
    })
    expect(icon().props('name')).toBe('tabler:moon')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('applies the size prop to the button height classes', async () => {
    const sm = await mountSuspended(Theme)
    expect(sm.get('button').classes()).toContain('min-h-8')

    const md = await mountSuspended(Theme, { props: { size: 'md' } })
    expect(md.get('button').classes()).toContain('min-h-10')

    const lg = await mountSuspended(Theme, { props: { size: 'lg' } })
    expect(lg.get('button').classes()).toContain('min-h-12')
  })
})
