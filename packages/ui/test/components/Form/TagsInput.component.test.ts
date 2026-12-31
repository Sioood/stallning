import { useTagsInput } from '@ark-ui/vue/tags-input'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'

import UIFormTagsInput from '~ui/app/components/Form/TagsInput/index.vue'

const items = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Solid', value: 'solid' },
]

describe('UIFormTagsInput', () => {
  it('renders label and placeholder', async () => {
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        label: 'Tags',
        placeholder: 'Add tag…',
      },
    })

    expect(wrapper.text()).toContain('Tags')
    expect(wrapper.find('input[data-part="input"]').attributes('placeholder')).toBe('Add tag…')
  })

  it('associates the label and custom ids with the combobox input', async () => {
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        ids: { input: 'custom-tags-input', label: 'custom-tags-label' },
        items,
        label: 'Tags',
        portalled: false,
      },
    })

    await flushPromises()

    const input = wrapper.find('input[data-part="input"]')
    const label = wrapper.find('label')

    expect(input.attributes('id')).toBe('custom-tags-input')
    expect(label.attributes('id')).toBe('custom-tags-label')
    expect(label.attributes('for')).toBe('custom-tags-input')
  })

  it('associates the label with the base-mode input', async () => {
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        label: 'Tags',
        placeholder: 'Add tag…',
      },
    })

    const input = wrapper.get('input[data-part="input"]')
    const label = wrapper.get('label')
    expect(label.attributes('for')).toBe(input.attributes('id'))

    for (const candidate of wrapper.findAll('label[for]')) {
      const target = candidate.attributes('for')
      expect(target && wrapper.find(`#${target}`).exists()).toBe(true)
    }
  })

  it('honors custom ids in base mode', async () => {
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        ids: { input: 'base-tags-input', label: 'base-tags-label' },
        label: 'Tags',
      },
    })

    const input = wrapper.get('input[data-part="input"]')
    const label = wrapper.get('label')
    expect(label.attributes('id')).toBe('base-tags-label')
    expect(label.attributes('for')).toBe('base-tags-input')
    expect(input.attributes('id')).toBe('base-tags-input')
  })

  it('renders a non-labelling label in provider mode', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'ProviderHarness',
        setup() {
          const api = useTagsInput({ defaultValue: ['react'] })
          return () => h(UIFormTagsInput, { label: 'Provider tags', value: api.value })
        },
      }),
    )

    expect(wrapper.find('label').exists()).toBe(false)
    expect(wrapper.text()).toContain('Provider tags')
  })

  it('renders existing tags as chips', async () => {
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        modelValue: ['react', 'vue'],
      },
    })

    expect(wrapper.text()).toContain('react')
    expect(wrapper.text()).toContain('vue')
  })

  it('emits update:modelValue when a tag is removed', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        modelValue: ['react', 'vue'],
        'onUpdate:modelValue': onUpdateModelValue,
      },
    })

    const reactRemoveButton = wrapper.get('button[aria-label="Action pour react"]')

    await reactRemoveButton.trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith(['vue'])
  })

  it('shows combobox suggestions when items are provided', async () => {
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        inputValue: 'vu',
        items,
        portalled: false,
      },
    })

    await flushPromises()

    expect(wrapper.text()).toContain('Vue')
    expect(wrapper.text()).not.toContain('React')
  })

  it('adds a tag on Enter when input matches label case-insensitively', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        inputValue: 'react',
        items,
        'onUpdate:modelValue': onUpdateModelValue,
        portalled: false,
      },
    })

    const input = wrapper.find('input[data-part="input"]')
    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith(['react'])
  })

  it('adds a tag from combobox selection', async () => {
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        items,
        portalled: false,
      },
    })

    const input = wrapper.find('input[data-part="input"]')
    await input.setValue('react')
    await flushPromises()

    const item = wrapper.find('[data-part="item"][data-value="react"]')
    expect(item.exists()).toBe(true)
    await item.trigger('click')
    await flushPromises()

    expect(wrapper.text()).toContain('React')
  })

  it('clears all tags via clear trigger', async () => {
    const onUpdateModelValue = vi.fn()
    const wrapper = await mountSuspended(UIFormTagsInput, {
      props: {
        modelValue: ['react'],
        'onUpdate:modelValue': onUpdateModelValue,
        showClear: true,
      },
    })

    const clearTrigger = wrapper.find('[data-part="clear-trigger"]')
    expect(clearTrigger.exists()).toBe(true)

    await clearTrigger.trigger('click')
    await flushPromises()

    expect(onUpdateModelValue).toHaveBeenCalledWith([])
  })
})
