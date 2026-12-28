import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'

import UIFormPhoneInput from '~ui/app/components/Form/PhoneInput.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'

describe('UIFormPhoneInput', () => {
  it.each(['sm', 'lg'] as const)('passes the %s size to its country select', async (size) => {
    const wrapper = await mountSuspended(UIFormPhoneInput, {
      props: { size },
    })

    expect(wrapper.findComponent(UIFormSelect).props('size')).toBe(size)
  })
})
