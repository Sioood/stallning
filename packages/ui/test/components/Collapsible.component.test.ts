import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'

import Collapsible from '~ui/app/components/Collapsible.vue'

describe('Collapsible', () => {
  it('shows heading fallback and panel content', async () => {
    const wrapper = await mountSuspended(Collapsible, {
      props: { heading: 'Details' },
      slots: { default: 'Panel body' },
    })

    expect(wrapper.text()).toContain('Details')
    expect(wrapper.text()).toContain('Panel body')
  })

  it('disables the trigger and prevents focus and activation', async () => {
    const wrapper = await mountSuspended(Collapsible, {
      props: { disabled: true },
      slots: { default: 'Panel body' },
    })
    const trigger = wrapper.get('button').element

    expect(trigger.disabled).toBe(true)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    trigger.focus()
    expect(document.activeElement).not.toBe(trigger)

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    trigger.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', bubbles: true }))
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
    trigger.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', bubbles: true }))
    trigger.click()

    expect(trigger.getAttribute('aria-expanded')).toBe('false')
  })

  it('uses title slot over heading prop', async () => {
    const wrapper = await mountSuspended(Collapsible, {
      props: { heading: 'Ignored' },
      slots: {
        default: 'Content',
        title: 'Custom title',
      },
    })

    expect(wrapper.text()).toContain('Custom title')
    expect(wrapper.text()).not.toContain('Ignored')
  })
})
