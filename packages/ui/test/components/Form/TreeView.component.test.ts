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

  it('references the rendered field label from the tree', async () => {
    const wrapper = await mountSuspended(TreeView, {
      props: {
        items,
        label: 'Permissions',
      },
    })

    const tree = wrapper.find('[role="tree"]')
    const labelledBy = tree.attributes('aria-labelledby')

    expect(labelledBy).toBeTruthy()
    expect(wrapper.findAll(`[id="${labelledBy}"]`)).toHaveLength(1)
    expect(wrapper.find(`[id="${labelledBy}"]`).text()).toContain('Permissions')
  })

  it('honours an explicit label id and omits aria-labelledby when unlabeled', async () => {
    const withId = await mountSuspended(TreeView, {
      props: {
        ids: { label: 'custom-tree-label' },
        items,
        label: 'Permissions',
      },
    })

    expect(withId.find('[role="tree"]').attributes('aria-labelledby')).toBe('custom-tree-label')
    expect(withId.findAll('[id="custom-tree-label"]')).toHaveLength(1)

    const unlabeled = await mountSuspended(TreeView, { props: { items } })

    expect(unlabeled.find('[role="tree"]').attributes('aria-labelledby')).toBeUndefined()
  })
})
