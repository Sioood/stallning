import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import Switch from '~ui/app/components/Switch.vue'

describe('UISwitch', () => {
  it('keeps a disabled switch unchanged when Space is pressed', async () => {
    const wrapper = await mountSuspended(Switch, {
      props: {
        disabled: true,
        label: 'Notifications',
        modelValue: false,
      },
    })
    const root = wrapper.find('[data-scope="switch"][data-part="root"]')

    ;(root.element as HTMLElement).focus()
    await root.trigger('keydown', { key: ' ' })
    await root.trigger('keyup', { key: ' ' })
    await flushPromises()

    expect(root.attributes('data-state')).toBe('unchecked')
  })

  it('applies focus-visible styling to the visible control', async () => {
    const wrapper = await mountSuspended(Switch, {
      props: {
        label: 'Focus switch',
        name: 'focus',
      },
    })
    const root = wrapper.find('[data-scope="switch"][data-part="root"]')
    const control = wrapper.find('[data-scope="switch"][data-part="control"]')

    expect(root.classes()).toContain('group')
    expect(control.classes()).toContain('group-data-[focus-visible]:focus-ring')
  })
})
