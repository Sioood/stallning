import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import UIFormPhoneInput from '~ui/app/components/Form/PhoneInput.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'

describe('UIFormPhoneInput', () => {
  const items = [
    { label: 'United States', value: '+1' },
    { label: 'United Kingdom', value: '+44' },
  ]

  it.each(['sm', 'lg'] as const)('passes the %s size to its country select', async (size) => {
    const wrapper = await mountSuspended(UIFormPhoneInput, {
      props: { size },
    })

    expect(wrapper.findComponent(UIFormSelect).props('size')).toBe(size)
  })

  it('updates the combined model when the country is selected', async () => {
    const wrapper = await mountSuspended(UIFormPhoneInput, {
      props: {
        items,
        modelValue: '+1 5551234',
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()
    const item = document.body.querySelector('[data-part="item"][data-value="+44"]')
    expect(item).not.toBeNull()
    item?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')).toContainEqual(['+44 5551234'])
  })

  it('selects a country with the keyboard and updates the combined model', async () => {
    const wrapper = await mountSuspended(UIFormPhoneInput, {
      props: {
        items,
        modelValue: '+1 5551234',
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    const content = document.body.querySelector('[data-part="content"]')
    expect(content).not.toBeNull()
    content?.dispatchEvent(
      new KeyboardEvent('keydown', { code: 'ArrowDown', key: 'ArrowDown', bubbles: true }),
    )
    await flushPromises()
    content?.dispatchEvent(
      new KeyboardEvent('keydown', { code: 'ArrowDown', key: 'ArrowDown', bubbles: true }),
    )
    await flushPromises()
    content?.dispatchEvent(
      new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter', bubbles: true }),
    )
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')).toContainEqual(['+44 5551234'])
  })
})
