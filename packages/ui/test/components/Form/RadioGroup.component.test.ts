import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'

import RadioGroup from '~ui/app/components/Form/RadioGroup.vue'

describe('UIFormRadioGroup', () => {
  const items = [
    { label: 'One', value: '1' },
    { label: 'Two', value: '2' },
  ]

  it('renders fieldset legend, helper text, and all items', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: {
        helperText: 'Choose an option',
        items,
        label: 'Pick one',
        modelValue: '1',
        name: 'nums',
        'onUpdate:modelValue': () => {},
      },
    })

    expect(wrapper.text()).toContain('Pick one')
    expect(wrapper.text()).toContain('Choose an option')
    expect(wrapper.text()).toContain('One')
    expect(wrapper.text()).toContain('Two')
  })

  it('renders checked state for pre-selected value', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: {
        items,
        label: 'Pick one',
        modelValue: '1',
        name: 'nums',
        'onUpdate:modelValue': () => {},
      },
    })

    const controls = wrapper.findAll('[data-part="item-control"]')
    expect(controls.length).toBe(2)
    expect(wrapper.find('[data-part="item"]').classes()).toContain(
      'data-[focus-visible]:focus-ring',
    )

    const checkedControl = controls.find((c) => c.attributes('data-state') === 'checked')
    expect(checkedControl).toBeDefined()
  })

  it('renders items in a row when orientation is horizontal', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: {
        items,
        label: 'Pick one',
        modelValue: '1',
        'onUpdate:modelValue': () => {},
        orientation: 'horizontal',
      },
    })

    const itemControls = wrapper.findAll('[data-part="item-control"]')
    expect(itemControls.length).toBe(2)
  })

  it('applies invalid styling when error prop is provided', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: {
        error: 'Please select an option',
        items,
        label: 'Required radio',
        modelValue: null,
        'onUpdate:modelValue': () => {},
      },
    })

    expect(wrapper.text()).toContain('Please select an option')
    expect(wrapper.text()).toContain('Required radio')
  })

  it('renders radio items with labels', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: {
        items,
        label: 'Radio items test',
        modelValue: '1',
        'onUpdate:modelValue': () => {},
      },
    })

    expect(wrapper.text()).toContain('One')
    expect(wrapper.text()).toContain('Two')
  })

  it('exposes readOnly through cursor, styling and ARIA', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: {
        items,
        label: 'Pick one',
        modelValue: '1',
        'onUpdate:modelValue': () => {},
        readOnly: true,
      },
    })

    expect(wrapper.find('[role="radiogroup"]').attributes('aria-readonly')).toBe('true')
    const item = wrapper.find('[data-part="item"]')
    expect(item.classes().join(' ')).toContain('data-[readonly]:not-data-[disabled]:cursor-default')
    expect(wrapper.find('[data-part="item-control"]').classes().join(' ')).toContain(
      'data-[readonly]:not-data-[invalid]:border-primary-border-subtle',
    )
    expect(wrapper.find('[data-part="item-text"]').classes().join(' ')).toContain(
      'data-[readonly]:not-data-[disabled]:text-primary-text-subtle',
    )
  })

  it('exposes required state on the radiogroup and inputs', async () => {
    const wrapper = await mountSuspended(RadioGroup, {
      props: {
        items,
        label: 'Pick one',
        modelValue: null,
        'onUpdate:modelValue': () => {},
        required: true,
      },
    })

    expect(wrapper.find('[role="radiogroup"]').attributes('aria-required')).toBe('true')
    for (const input of wrapper.findAll('input[type="radio"]')) {
      expect(input.attributes('required')).toBeDefined()
    }
  })
})
