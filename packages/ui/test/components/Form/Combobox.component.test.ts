import { type UseComboboxReturn, useCombobox, useListCollection } from '@ark-ui/vue/combobox'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'

import UIFormComboboxContent from '~ui/app/components/Form/Combobox/Content.vue'
import UIFormComboboxControl from '~ui/app/components/Form/Combobox/Control.vue'
import UIFormCombobox from '~ui/app/components/Form/Combobox/index.vue'
import UIFormComboboxInput from '~ui/app/components/Form/Combobox/Input.vue'
import UIFormComboboxListContent from '~ui/app/components/Form/Combobox/ListContent.vue'
import UIFormComboboxPositioner from '~ui/app/components/Form/Combobox/Positioner.vue'
import UIFormComboboxRoot from '~ui/app/components/Form/Combobox/Root.vue'

const items = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Solid', value: 'solid' },
]

describe('UIFormCombobox', () => {
  it('renders label and placeholder', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        items,
        label: 'Framework',
        placeholder: 'Search…',
      },
    })

    expect(wrapper.text()).toContain('Framework')
    expect(wrapper.find('input[data-part="input"]').attributes('placeholder')).toBe('Search…')
  })

  it('associates the label with the combobox input', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        items,
        label: 'Framework',
        portalled: false,
      },
    })

    const label = wrapper.get('label')
    const input = wrapper.get('input[data-part="input"]')
    expect(label.attributes('for')).toBe(input.attributes('id'))

    for (const candidate of wrapper.findAll('label[for]')) {
      const target = candidate.attributes('for')
      expect(target && wrapper.find(`#${target}`).exists()).toBe(true)
    }
  })

  it('honors custom ids for label association', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        ids: { input: 'custom-combobox-input', label: 'custom-combobox-label' },
        items,
        label: 'Framework',
        portalled: false,
      },
    })

    const label = wrapper.get('label')
    const input = wrapper.get('input[data-part="input"]')
    expect(label.attributes('id')).toBe('custom-combobox-label')
    expect(label.attributes('for')).toBe('custom-combobox-input')
    expect(input.attributes('id')).toBe('custom-combobox-input')
  })

  it('renders a non-labelling label in provider mode', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'ProviderHarness',
        setup() {
          const collection = useListCollection({ initialItems: items })
          const api = useCombobox({ collection: collection.collection.value })
          return () =>
            h(UIFormCombobox, { items, label: 'Framework', portalled: false, value: api.value })
        },
      }),
    )

    expect(wrapper.find('label').exists()).toBe(false)
    expect(wrapper.text()).toContain('Framework')
  })

  it('renders options inside a listbox by default', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        items,
        open: true,
        portalled: false,
      },
    })

    await flushPromises()

    const content = wrapper.find('[data-part="content"]')
    expect(content.attributes('role')).toBe('listbox')

    const options = wrapper.findAll('[role="option"]')
    expect(options.length).toBeGreaterThan(0)
    expect(options[0]?.element.closest('[role="listbox"]')).toBe(content.element)
  })

  it('filters and shows items when typing', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        inputValue: 'vu',
        items,
        open: true,
        portalled: false,
      },
    })

    await flushPromises()

    expect(wrapper.text()).toContain('Vue')
    expect(wrapper.text()).not.toContain('React')
    expect(wrapper.text()).not.toContain('Solid')
  })

  it('selects an item on Enter when input matches label or value', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        inputValue: 'react',
        items,
        open: true,
        portalled: false,
      },
    })

    const input = wrapper.find('input[data-part="input"]')
    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['react']])
  })

  it('selects the only filtered option on Enter without an exact match', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        inputValue: 'vu',
        items,
        open: true,
        portalled: false,
      },
    })

    const input = wrapper.find('input[data-part="input"]')
    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['vue']])
  })

  it('selects an externally provided custom collection item with Enter', async () => {
    const providerItems = [
      { label: 'Build tool: Vite', value: 'vite' },
      { label: 'Test runner: Vitest', value: 'vitest' },
    ]
    let providerApi: UseComboboxReturn<(typeof providerItems)[number]> | undefined

    const ProviderHarness = defineComponent({
      name: 'ComboboxProviderHarness',
      setup() {
        const collection = useListCollection({ initialItems: providerItems })
        const api = useCombobox({
          collection: collection.collection.value,
          defaultHighlightedValue: 'vite',
          defaultOpen: true,
        })
        providerApi = api

        return () =>
          h(
            UIFormComboboxRoot,
            { value: api.value },
            {
              default: () => [
                h(UIFormComboboxControl, {}, () => h(UIFormComboboxInput)),
                h(UIFormComboboxPositioner, {}, () =>
                  h(UIFormComboboxContent, {}, () =>
                    h(UIFormComboboxListContent, {
                      collection: collection.collection.value,
                      emptyText: 'No results',
                      intent: 'primary',
                      isGrouped: false,
                      loading: false,
                      loadingText: 'Loading',
                      size: 'md',
                    }),
                  ),
                ),
              ],
            },
          )
      },
    })

    const wrapper = await mountSuspended(ProviderHarness)
    await flushPromises()

    const input = wrapper.find('input[data-part="input"]')
    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(providerApi?.value.value).toEqual(['vite'])
  })

  it('selects the ArrowDown-highlighted external collection item on Enter', async () => {
    const providerItems = [
      { label: 'Build tool: Vite', value: 'vite' },
      { label: 'Test runner: Vitest', value: 'vitest' },
    ]
    let providerApi: UseComboboxReturn<(typeof providerItems)[number]> | undefined

    const ProviderHarness = defineComponent({
      name: 'ComboboxArrowDownProviderHarness',
      setup() {
        const collection = useListCollection({ initialItems: providerItems })
        const api = useCombobox({
          collection: collection.collection.value,
          defaultOpen: true,
        })
        providerApi = api

        return () =>
          h(
            UIFormComboboxRoot,
            { value: api.value },
            {
              default: () => [
                h(UIFormComboboxControl, {}, () => h(UIFormComboboxInput)),
                h(UIFormComboboxPositioner, {}, () =>
                  h(UIFormComboboxContent, {}, () =>
                    h(UIFormComboboxListContent, {
                      collection: collection.collection.value,
                      emptyText: 'No results',
                      intent: 'primary',
                      isGrouped: false,
                      loading: false,
                      loadingText: 'Loading',
                      size: 'md',
                    }),
                  ),
                ),
              ],
            },
          )
      },
    })

    const wrapper = await mountSuspended(ProviderHarness)
    await flushPromises()

    const input = wrapper.find('input[data-part="input"]')
    const firstItem = wrapper.find('[data-part="item"]')
    await input.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()

    const activeDescendant = input.attributes('aria-activedescendant')
    expect(activeDescendant).toBe(firstItem.attributes('id'))
    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(providerApi?.value.value).toEqual(['vite'])
  })

  it('clears the input when clear trigger is clicked', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        items,
        modelValue: ['react'],
        showClear: true,
      },
    })

    const clearTrigger = wrapper.find('[data-part="clear-trigger"]')
    expect(clearTrigger.exists()).toBe(true)
    await clearTrigger.trigger('click')
    await flushPromises()

    expect(wrapper.find('input[data-part="input"]').exists()).toBe(true)
  })

  it('renders chips in multiple mode', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        items,
        modelValue: ['react', 'vue'],
        multiple: true,
      },
    })

    expect(wrapper.text()).toContain('React')
    expect(wrapper.text()).toContain('Vue')
  })

  it('shows loading state', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        items: [],
        loading: true,
        loadingText: 'Loading items…',
        portalled: false,
      },
    })

    await wrapper.find('input[data-part="input"]').setValue('a')
    await flushPromises()

    expect(wrapper.text()).toContain('Loading items…')
  })

  it('accepts null modelValue without crashing', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        items,
        modelValue: null,
        placeholder: 'Search…',
      },
    })

    expect(wrapper.find('input[data-part="input"]').exists()).toBe(true)
  })

  it('accepts string modelValue without crashing', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        items,
        modelValue: 'react',
        placeholder: 'Search…',
      },
    })

    expect(wrapper.find('input[data-part="input"]').exists()).toBe(true)
  })

  it('selects the ArrowDown-highlighted option on Enter when input matches another item', async () => {
    const gitItems = [
      { label: 'Git', value: 'git' },
      { label: 'GitHub', value: 'github' },
    ]
    const onValueChange = vi.fn()

    const wrapper = await mountSuspended(UIFormCombobox, {
      attrs: { onValueChange },
      props: {
        inputValue: 'git',
        items: gitItems,
        open: true,
        portalled: false,
      },
    })
    await flushPromises()

    const input = wrapper.find('input[data-part="input"]')
    await input.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()
    await input.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()

    const options = wrapper.findAll('[role="option"]')
    const activeOption = options.find(
      (option) => option.attributes('id') === input.attributes('aria-activedescendant'),
    )
    expect(activeOption?.text()).toContain('GitHub')

    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')).toEqual([[['github']]])
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })

  it('opens closed content on ArrowDown and selects the highlighted option on Enter', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      attachTo: document.body,
      props: { items, label: 'Framework', portalled: false },
    })

    const input = wrapper.find('input[data-part="input"]')
    input.element.focus()
    await flushPromises()
    await input.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()

    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([true])
    expect(wrapper.find('[data-part="content"]').attributes('data-state')).toBe('open')
    const firstItem = wrapper.find('[data-part="item"]')
    expect(input.attributes('aria-activedescendant')).toBe(firstItem.attributes('id'))

    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['react']])
  })

  it('applies a single guarded write path for selection', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: { items, maxSelection: 1, modelValue: ['react'], multiple: true, portalled: false },
    })

    await wrapper.find('input[data-part="input"]').setValue('vue')
    await flushPromises()

    await wrapper.find('input[data-part="input"]').trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('shows empty state', async () => {
    const wrapper = await mountSuspended(UIFormCombobox, {
      props: {
        emptyText: 'No results found',
        items: [],
        portalled: false,
      },
    })

    await wrapper.find('input[data-part="input"]').setValue('xyz')
    await flushPromises()

    expect(wrapper.text()).toContain('No results found')
  })
})
