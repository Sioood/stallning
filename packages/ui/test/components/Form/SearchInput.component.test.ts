import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'

import SearchInput from '~ui/app/components/Form/SearchInput.vue'

describe('UIFormSearchInput', () => {
  it('forwards attrs to the searchbox input', async () => {
    const wrapper = await mountSuspended(SearchInput, {
      attrs: {
        'aria-label': 'Search traces',
        class: 'custom-class',
        'data-testid': 'trace-search',
        id: 'trace-search',
      },
    })

    const input = wrapper.get('input[role="searchbox"]')
    expect(input.attributes('aria-label')).toBe('Search traces')
    expect(input.attributes('data-testid')).toBe('trace-search')
    expect(input.attributes('id')).toBe('trace-search')
    expect(input.classes()).toContain('custom-class')
  })

  it('associates a label prop with the searchbox input', async () => {
    const wrapper = await mountSuspended(SearchInput, {
      props: {
        label: 'Filter traces',
      },
    })

    const label = wrapper.get('label')
    const input = wrapper.get('input[role="searchbox"]')
    expect(label.text()).toContain('Filter traces')
    expect(label.attributes('for')).toBe(input.attributes('id'))
  })

  it('flushes the current query on Enter before the debounce expires', async () => {
    const onUpdate = vi.fn()
    const wrapper = await mountSuspended(SearchInput, {
      props: {
        debounce: 1000,
        modelValue: '',
        'onUpdate:modelValue': onUpdate,
      },
    })

    const input = wrapper.get('input[role="searchbox"]')
    await input.setValue('typed query')
    await input.trigger('keydown', { key: 'Enter' })

    expect(onUpdate).toHaveBeenLastCalledWith('typed query')
  })
})
