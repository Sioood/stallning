import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'

import SearchInput from '~ui/app/components/Form/SearchInput.vue'

describe('UIFormSearchInput', () => {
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
