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

  it('names the country select trigger', async () => {
    const wrapper = await mountSuspended(UIFormPhoneInput, {
      props: { items, modelValue: '+1 5551234' },
    })

    const trigger = wrapper.find('button[data-part="trigger"]')
    expect(trigger.attributes('aria-label')).toBe('Pays et indicatif')
    expect(trigger.attributes('aria-labelledby')).toBeUndefined()
  })

  it('joins the country select shell to the number input shell', async () => {
    const wrapper = await mountSuspended(UIFormPhoneInput, {
      props: { items, modelValue: '+1 5551234' },
    })

    const join = wrapper.find('.join')
    expect(join.exists()).toBe(true)
    expect(join.findAll(':scope > .join-item')).toHaveLength(1)

    const countrySelect = wrapper.findComponent(UIFormSelect)
    expect(countrySelect.find('.join-item').exists()).toBe(true)

    const trigger = countrySelect.find('button[data-part="trigger"]')
    expect(trigger.classes()).toContain('rounded-none')
    expect(trigger.classes()).not.toContain('border-r-0')
  })

  it('forwards invalid, disabled and read-only state to the country select', async () => {
    const wrapper = await mountSuspended(UIFormPhoneInput, {
      props: {
        disabled: true,
        invalid: true,
        items,
        modelValue: '+1 5551234',
        readOnly: true,
      },
    })

    const countrySelect = wrapper.findComponent(UIFormSelect)
    expect(countrySelect.props('invalid')).toBe(true)
    expect(countrySelect.props('disabled')).toBe(true)
    expect(countrySelect.props('readOnly')).toBe(true)
    expect(wrapper.find('button[data-part="trigger"]').attributes('disabled')).toBeDefined()
    expect(wrapper.find('input').attributes('disabled')).toBeDefined()
  })

  it('derives the country select invalid state from the error message', async () => {
    const wrapper = await mountSuspended(UIFormPhoneInput, {
      props: { error: 'Phone number is required', items },
    })

    expect(wrapper.findComponent(UIFormSelect).props('invalid')).toBe(true)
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
