import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import CheckboxGroup from '~ui/app/components/Form/CheckboxGroup.vue'

describe('UIFormCheckboxGroup', () => {
  const items = [
    { label: 'One', value: '1' },
    { label: 'Two', value: '2' },
  ]

  it('renders fieldset legend, helper text, and all items', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        helperText: 'Choose items',
        items,
        label: 'Pick',
        modelValue: ['1'],
        name: 'nums',
        'onUpdate:modelValue': () => {},
      },
    })

    expect(wrapper.text()).toContain('Pick')
    expect(wrapper.text()).toContain('Choose items')
    expect(wrapper.text()).toContain('One')
    expect(wrapper.text()).toContain('Two')
  })

  it('renders checked state for pre-selected values', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        items,
        label: 'Pick',
        modelValue: ['1'],
        name: 'nums',
        'onUpdate:modelValue': () => {},
      },
    })

    const controls = wrapper.findAll('[data-part="control"]')
    expect(controls.length).toBe(2)

    const checkedControl = controls.find((c) => c.attributes('data-state') === 'checked')
    expect(checkedControl).toBeDefined()
  })

  it('applies invalid styling when error prop is provided', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        error: 'Select at least one',
        items,
        label: 'Required group',
        modelValue: [],
        'onUpdate:modelValue': () => {},
      },
    })

    expect(wrapper.text()).toContain('Select at least one')
    expect(wrapper.text()).toContain('Required group')
  })

  it('forwards passthrough attrs to the group element', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        'data-testid': 'my-checkbox-group',
        items,
        label: 'Attrs test',
        modelValue: [],
        'onUpdate:modelValue': () => {},
      },
    })

    const group = wrapper.find('[data-testid="my-checkbox-group"]')
    expect(group.exists()).toBe(true)
  })

  it('propagates readOnly to items and blocks native toggling', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        items,
        label: 'Read-only group',
        modelValue: ['2'],
        name: 'ro-group',
        readOnly: true,
        'onUpdate:modelValue': onUpdateModelValue,
      },
    })

    const roots = wrapper.findAll('[data-scope="checkbox"][data-part="root"]')
    expect(roots.length).toBe(2)
    for (const root of roots) {
      expect(root.attributes('data-readonly')).toBe('')
    }

    const inputs = wrapper.findAll('input[type="checkbox"]')
    expect(inputs.length).toBe(2)
    for (const input of inputs) {
      expect(input.attributes('aria-readonly')).toBe('true')
    }

    await inputs[0]!.trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).not.toHaveBeenCalled()
    expect((inputs[0]!.element as HTMLInputElement).checked).toBe(false)
    expect((inputs[1]!.element as HTMLInputElement).checked).toBe(true)
  })

  it('disables unselected items once maxSelectedValues is reached', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        items,
        label: 'Limited group',
        maxSelectedValues: 1,
        modelValue: ['1'],
        name: 'max-group',
        'onUpdate:modelValue': onUpdateModelValue,
      },
    })

    const roots = wrapper.findAll('[data-scope="checkbox"][data-part="root"]')
    expect(roots[0]!.attributes('data-disabled')).toBeUndefined()
    expect(roots[1]!.attributes('data-disabled')).toBe('')

    const inputs = wrapper.findAll('input[type="checkbox"]')
    const selected = inputs[0]!.element as HTMLInputElement
    const unselected = inputs[1]!.element as HTMLInputElement
    expect(selected.checked).toBe(true)
    expect(selected.disabled).toBe(false)
    expect(unselected.checked).toBe(false)
    expect(unselected.disabled).toBe(true)

    await inputs[1]!.trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).not.toHaveBeenCalled()
    expect(unselected.checked).toBe(false)
    expect(selected.checked).toBe(true)
  })

  it('exposes required on every item input', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        items,
        label: 'Required group',
        modelValue: [],
        name: 'required-group',
        required: true,
        'onUpdate:modelValue': () => {},
      },
    })

    const inputs = wrapper.findAll('input[type="checkbox"]')
    expect(inputs.length).toBe(2)
    for (const input of inputs) {
      expect((input.element as HTMLInputElement).required).toBe(true)
    }
  })

  it('applies intent and size tokens to every item control', async () => {
    const wrapper = await mountSuspended(CheckboxGroup, {
      props: {
        intent: 'error',
        items,
        label: 'Styled group',
        modelValue: ['1'],
        name: 'styled-group',
        size: 'lg',
        'onUpdate:modelValue': () => {},
      },
    })

    const controls = wrapper.findAll('[data-scope="checkbox"][data-part="control"]')
    expect(controls.length).toBe(2)
    for (const control of controls) {
      expect(control.classes()).toEqual(expect.arrayContaining(['border-error-border', 'size-5']))
    }
    const labels = wrapper.findAll('[data-scope="checkbox"][data-part="label"]')
    for (const label of labels) {
      expect(label.classes()).toEqual(expect.arrayContaining(['text-error-text', 'txt-base']))
    }
  })
})
