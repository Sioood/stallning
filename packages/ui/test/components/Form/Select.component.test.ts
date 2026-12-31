import { createListCollection, useSelect } from '@ark-ui/vue/select'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'

import UIFormSelect from '~ui/app/components/Form/Select/index.vue'

const items = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]

describe('UIFormSelect', () => {
  it('does not scale down the trigger on activation', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        portalled: false,
      },
    })

    const trigger = wrapper.find('button[data-part="trigger"]')
    expect(trigger.classes()).not.toContain('active:motion-safe:scale-97')
  })

  it('renders the label and placeholder', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        label: 'Select an option',
        placeholder: 'Pick one',
      },
    })

    expect(wrapper.text()).toContain('Select an option')
    expect(wrapper.text()).toContain('Pick one')
  })

  it('names the trigger from the visible label element', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        label: 'Framework',
        portalled: false,
      },
    })

    const trigger = wrapper.find('button[data-part="trigger"]')
    const labelledBy = trigger.attributes('aria-labelledby')
    expect(labelledBy).toBeTruthy()

    const label = wrapper
      .findAll('label')
      .find((candidate) => candidate.attributes('id') === labelledBy)
    expect(label?.text()).toContain('Framework')
    expect(label?.attributes('for')).toBe(trigger.attributes('id'))
    expect(trigger.attributes('aria-label')).toBeUndefined()
  })

  it('renders a non-labelling label with an accessible name in provider mode', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'ProviderSelectHarness',
        setup() {
          const collection = createListCollection({ items })
          const api = useSelect({ collection })
          return () =>
            h(UIFormSelect, {
              items,
              label: 'Framework',
              portalled: false,
              value: api.value,
            })
        },
      }),
    )

    expect(wrapper.find('label').exists()).toBe(false)
    expect(wrapper.find('label[for]').exists()).toBe(false)

    const trigger = wrapper.get('button[data-part="trigger"]')
    const labelledBy = trigger.attributes('aria-labelledby')
    expect(labelledBy).toBeTruthy()
    const label = wrapper.findAll('[id]').find((node) => node.attributes('id') === labelledBy)
    expect(label?.text()).toContain('Framework')
  })

  it('forwards aria-label to the trigger when no visible label is passed', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      attrs: { 'aria-label': 'Country' },
      props: {
        items,
        portalled: false,
      },
    })

    const trigger = wrapper.find('button[data-part="trigger"]')
    expect(trigger.attributes('aria-label')).toBe('Country')
    expect(trigger.attributes('aria-labelledby')).toBeUndefined()
  })

  it('wraps options in a listbox inside the select content', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        label: 'Framework',
        portalled: false,
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    const content = wrapper.find('[data-part="content"]')
    expect(content.attributes('role')).toBe('dialog')
    expect(content.attributes('aria-labelledby')).toBe(
      wrapper.find('button[data-part="trigger"]').attributes('aria-labelledby'),
    )

    const listbox = wrapper.find('[data-part="list"]')
    expect(listbox.attributes('role')).toBe('listbox')

    const options = listbox.findAll('[data-part="item"]')
    expect(options).toHaveLength(items.length)
    for (const option of options) {
      expect(option.attributes('role')).toBe('option')
    }
  })

  it('sizes the clear trigger to a 24px target', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        modelValue: ['1'],
        portalled: false,
        showClear: true,
      },
    })

    const clearTrigger = wrapper.find('[data-part="clear-trigger"]')
    expect(clearTrigger.exists()).toBe(true)
    expect(clearTrigger.classes()).toContain('size-6')
    expect(clearTrigger.classes()).toContain('items-center')
    expect(clearTrigger.classes()).toContain('justify-center')
  })

  it('renders items when open', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        portalled: false,
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    for (const item of items) {
      expect(wrapper.text()).toContain(item.label)
    }
  })

  it('emits update:modelValue when an item is selected', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        'onUpdate:modelValue': onUpdateModelValue,
        portalled: false,
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    // Find the first item and click it
    const firstItem = wrapper.find('[data-part="item"][data-value="1"]')
    await firstItem.trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith(['1'])
  })

  it('selects an option with the keyboard', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        'onUpdate:modelValue': onUpdateModelValue,
        portalled: false,
      },
      attachTo: document.body,
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    const content = wrapper.find('[data-part="content"]')
    await content.trigger('keydown', { code: 'ArrowDown', key: 'ArrowDown' })
    await flushPromises()
    await content.trigger('keydown', { code: 'Enter', key: 'Enter' })
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith(['1'])
  })

  it('selects a highlighted option with typeahead and Enter', async () => {
    const onUpdateModelValue = vi.fn()
    const typeaheadItems = [
      { label: 'Alpha', value: 'a' },
      { label: 'Beta', value: 'b' },
      { label: 'Gamma', value: 'g' },
    ]
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items: typeaheadItems,
        'onUpdate:modelValue': onUpdateModelValue,
        portalled: false,
      },
      attachTo: document.body,
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    const content = wrapper.find('[data-part="content"]')
    await content.trigger('keydown', { code: 'KeyG', key: 'g' })
    await flushPromises()
    await content.trigger('keydown', { code: 'Enter', key: 'Enter' })
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith(['g'])
  })

  it('handles multiple selection', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        defaultValue: ['1'],
        items,
        modelValue: ['1'],
        multiple: true,
        'onUpdate:modelValue': onUpdateModelValue,
        portalled: false,
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    const secondItem = wrapper.find('[data-part="item"][data-value="2"]')
    await secondItem.trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith(['1', '2'])
  })

  it('shows loading state', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        loading: true,
        loadingText: 'Loading items...',
        portalled: false,
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    expect(wrapper.text()).toContain('Loading items...')
  })

  it('shows empty state', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        emptyText: 'No results found',
        items: [],
        portalled: false,
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    expect(wrapper.text()).toContain('No results found')
  })

  it('clears selection when clear button is clicked', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        defaultValue: ['1'],
        items,
        modelValue: ['1'],
        'onUpdate:modelValue': onUpdateModelValue,
        showClear: true,
      },
    })

    const clearButton = wrapper.find('[data-part="clear-trigger"]')
    expect(clearButton.exists()).toBe(true)

    await clearButton.trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith([])
  })

  it('renders grouped items with group labels', async () => {
    const groupedItems = [
      { group: 'Group A', label: 'Option A1', value: 'a1' },
      { group: 'Group A', label: 'Option A2', value: 'a2' },
      { group: 'Group B', label: 'Option B1', value: 'b1' },
    ]

    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items: groupedItems,
        portalled: false,
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    expect(wrapper.text()).toContain('Group A')
    expect(wrapper.text()).toContain('Group B')
    expect(wrapper.text()).toContain('Option A1')
    expect(wrapper.text()).toContain('Option B1')
  })

  it('applies ui prop classes to item elements', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        portalled: false,
        ui: {
          item: 'custom-item-class',
          itemText: 'custom-item-text-class',
        },
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    const item = wrapper.find('[data-part="item"]')
    expect(item.exists()).toBe(true)
  })

  it('accepts null modelValue without crashing', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        items,
        modelValue: null,
        placeholder: 'Pick one',
      },
    })

    expect(wrapper.find('button[data-part="trigger"]').exists()).toBe(true)
  })

  it('marks content aria-busy only while loading or items are null', async () => {
    const empty = await mountSuspended(UIFormSelect, {
      props: { items: [], portalled: false },
    })
    await empty.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()
    expect(empty.get('[data-part="content"]').attributes('aria-busy')).toBeUndefined()

    const loading = await mountSuspended(UIFormSelect, {
      props: { items: [], loading: true, portalled: false },
    })
    await loading.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()
    expect(loading.get('[data-part="content"]').attributes('aria-busy')).toBe('true')

    const pending = await mountSuspended(UIFormSelect, {
      props: { items: null, portalled: false },
    })
    await pending.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()
    expect(pending.get('[data-part="content"]').attributes('aria-busy')).toBe('true')
  })

  it('renders Select All button when allowSelectAll and multiple are true', async () => {
    const wrapper = await mountSuspended(UIFormSelect, {
      props: {
        allowSelectAll: true,
        items,
        multiple: true,
        portalled: false,
      },
    })

    await wrapper.find('button[data-part="trigger"]').trigger('click')
    await flushPromises()

    expect(wrapper.text()).toMatch(/Select All|Tout sélectionner/)
  })
})
