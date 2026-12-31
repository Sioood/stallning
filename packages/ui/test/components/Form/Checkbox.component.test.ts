import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import Checkbox from '~ui/app/components/Form/Checkbox.vue'

describe('UIFormCheckbox', () => {
  it('renders label and hidden input with name', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        label: 'Accept terms',
        name: 'terms',
      },
    })

    expect(wrapper.text()).toContain('Accept terms')
    const hidden = wrapper.find('input[type="checkbox"]')
    expect(hidden.exists()).toBe(true)
    expect(hidden.attributes('name')).toBe('terms')
  })

  it('applies focus-visible styling to the visible control', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        label: 'Focus checkbox',
        name: 'focus',
      },
    })

    const control = wrapper.find('[data-scope="checkbox"][data-part="control"]')
    expect(control.classes()).toContain('group-data-[focus-visible]:focus-ring')
  })

  it('reflects checked state from modelValue', async () => {
    const wrapperChecked = await mountSuspended(Checkbox, {
      props: {
        label: 'Opt in',
        modelValue: true,
        name: 'opt',
      },
    })

    expect(
      wrapperChecked.find('[data-scope="checkbox"][data-part="root"]').attributes('data-state'),
    ).toBe('checked')

    const wrapperUnchecked = await mountSuspended(Checkbox, {
      props: {
        label: 'Opt out',
        modelValue: false,
        name: 'opt2',
      },
    })

    expect(
      wrapperUnchecked.find('[data-scope="checkbox"][data-part="root"]').attributes('data-state'),
    ).toBe('unchecked')
  })

  it('emits update:modelValue when toggled', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        label: 'Subscribe',
        modelValue: false,
        name: 'sub',
        'onUpdate:modelValue': onUpdateModelValue,
      },
    })

    await wrapper.find('input[type="checkbox"]').trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith(true)
  })

  it('shows required indicator when required', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        label: 'Required box',
        name: 'req',
        required: true,
      },
    })

    expect(wrapper.text()).toContain('*')
  })

  it('applies invalid styling when error prop is provided', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        error: 'This must be checked',
        label: 'Error checkbox',
        name: 'err',
      },
    })

    const root = wrapper.find('[data-scope="checkbox"][data-part="root"]')
    expect(root.attributes('data-invalid')).toBe('')
  })

  it('emits blur event when hidden input loses focus', async () => {
    const onBlur = vi.fn()
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        label: 'Blur test',
        name: 'blur',
        onBlur,
      },
    })

    const hiddenInput = wrapper.find('input[type="checkbox"]')
    await hiddenInput.trigger('blur')

    expect(onBlur).toHaveBeenCalled()
  })

  it('renders only control when inGroup is true', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        inGroup: true,
        label: 'Group item',
        name: 'group',
      },
    })

    expect(wrapper.find('[data-scope="field"]').exists()).toBe(false)
    expect(wrapper.find('[data-scope="checkbox"]').exists()).toBe(true)
  })

  it('forwards aria-label to the checkbox root', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        'aria-label': 'Select row',
        controlOnly: true,
      },
    })

    expect(wrapper.find('[data-scope="checkbox"][data-part="root"]').attributes('aria-label')).toBe(
      'Select row',
    )
  })

  it('binds v-model when controlOnly is true', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        controlOnly: true,
        modelValue: false,
        'onUpdate:modelValue': onUpdateModelValue,
      },
    })

    await wrapper.find('input[type="checkbox"]').trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith(true)
  })

  it('exposes readOnly state in ARIA and styles and blocks toggling', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        label: 'Read-only checkbox',
        modelValue: false,
        name: 'ro',
        readOnly: true,
        'onUpdate:modelValue': onUpdateModelValue,
      },
    })

    const root = wrapper.find('[data-scope="checkbox"][data-part="root"]')
    expect(root.attributes('data-readonly')).toBe('')
    expect(root.classes()).toContain('data-[readonly]:not-data-[disabled]:cursor-default')

    const hiddenInput = wrapper.find('input[type="checkbox"]')
    expect(hiddenInput.attributes('aria-readonly')).toBe('true')

    const control = wrapper.find('[data-scope="checkbox"][data-part="control"]')
    expect(control.classes()).toContain(
      'data-[readonly]:not-data-[invalid]:border-primary-border-subtle',
    )
    const label = wrapper.find('[data-scope="checkbox"][data-part="label"]')
    expect(label.classes()).toContain(
      'data-[readonly]:not-data-[disabled]:text-primary-text-subtle',
    )

    await hiddenInput.trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).not.toHaveBeenCalled()
    expect((hiddenInput.element as HTMLInputElement).checked).toBe(false)
  })

  it('exposes required on the hidden input', async () => {
    const wrapper = await mountSuspended(Checkbox, {
      props: {
        label: 'Required checkbox',
        name: 'req-input',
        required: true,
      },
    })

    const hiddenInput = wrapper.find('input[type="checkbox"]')
    expect((hiddenInput.element as HTMLInputElement).required).toBe(true)
  })

  it('does not leak internal props or root bindings onto the root element', async () => {
    const standalone = await mountSuspended(Checkbox, {
      props: {
        intent: 'error',
        label: 'Standalone',
        name: 'attrs',
        size: 'lg',
      },
    })

    const standaloneRoot = standalone.find('[data-scope="checkbox"][data-part="root"]')
    expect(standaloneRoot.attributes()).not.toHaveProperty('intent')
    expect(standaloneRoot.attributes()).not.toHaveProperty('size')
    expect(standaloneRoot.attributes()).not.toHaveProperty('root-bindings')

    const grouped = await mountSuspended(Checkbox, {
      props: {
        inGroup: true,
        intent: 'error',
        label: 'Grouped',
        size: 'lg',
        value: 'a',
      },
    })

    const groupedRoot = grouped.find('[data-scope="checkbox"][data-part="root"]')
    expect(groupedRoot.attributes()).not.toHaveProperty('intent')
    expect(groupedRoot.attributes()).not.toHaveProperty('size')
    expect(groupedRoot.attributes()).not.toHaveProperty('root-bindings')
  })

  it('applies intent and size tokens to the control, indicator, and label', async () => {
    const success = await mountSuspended(Checkbox, {
      props: {
        intent: 'success',
        label: 'Success',
        modelValue: true,
        name: 'success',
        size: 'sm',
      },
    })

    const control = success.find('[data-scope="checkbox"][data-part="control"]')
    expect(control.classes()).toEqual(expect.arrayContaining(['border-success-border', 'size-3.5']))

    const indicator = success.findAll('[data-scope="checkbox"][data-part="indicator"]')[0]!
    expect(indicator.classes()).toEqual(
      expect.arrayContaining([
        'bg-success-fill-subtle',
        'group-data-[state=checked]:bg-success-fill',
      ]),
    )

    const label = success.find('[data-scope="checkbox"][data-part="label"]')
    expect(label.classes()).toEqual(expect.arrayContaining(['text-success-text', 'txt-caption']))

    const large = await mountSuspended(Checkbox, {
      props: {
        intent: 'accent',
        label: 'Accent',
        name: 'accent',
        size: 'lg',
      },
    })

    expect(large.find('[data-scope="checkbox"][data-part="control"]').classes()).toEqual(
      expect.arrayContaining(['border-accent-border', 'size-5']),
    )
    expect(large.find('[data-scope="checkbox"][data-part="label"]').classes()).toEqual(
      expect.arrayContaining(['text-accent-text', 'txt-base']),
    )
  })
})
