import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'

import TreeView from '~ui/app/components/Form/TreeView/index.vue'

const items = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'settings', label: 'Settings' },
]

describe('UIFormTreeView', () => {
  it('renders the label as non-labelling text with no dangling for', async () => {
    const wrapper = await mountSuspended(TreeView, {
      props: {
        items,
        label: 'Permissions',
      },
    })

    expect(wrapper.find('label').exists()).toBe(false)
    expect(wrapper.text()).toContain('Permissions')
  })
})
