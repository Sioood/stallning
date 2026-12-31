import { useSegmentGroup } from '@ark-ui/vue/segment-group'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'

import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'

describe('UISegmentGroup', () => {
  it('renders the correct number of items from options prop', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
          { label: 'C', value: 'c' },
        ],
      },
    })

    const items = wrapper.findAll('[data-part="item"]')
    expect(items).toHaveLength(3)
  })

  it('renders item labels correctly', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        options: [
          { label: 'React', value: 'react' },
          { label: 'Vue', value: 'vue' },
        ],
      },
    })

    expect(wrapper.text()).toContain('React')
    expect(wrapper.text()).toContain('Vue')
  })

  it('applies a visible focus treatment to items', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        options: [{ label: 'A', value: 'a' }],
      },
    })

    expect(wrapper.find('[data-part="item"]').classes()).toContain(
      'data-[focus-visible]:focus-ring',
    )
  })

  it('hides the empty item control so it does not offset item text', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        options: [{ label: '24 h', value: '24h' }],
        ui: { itemControl: 'sr-only' },
      },
    })

    const control = wrapper.find('[data-part="item-control"]')
    expect(control.classes()).toContain('sr-only')
    expect(control.classes()).toContain('hidden')
    expect(control.classes()).not.toContain('flex')
  })

  it('sets the initial modelValue as selected', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        modelValue: 'b',
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
        ],
      },
    })

    const items = wrapper.findAll('[data-part="item"]')
    expect(items[1]!.attributes('data-state')).toBe('checked')
  })

  it('renders the indicator element', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        modelValue: 'a',
        options: [{ label: 'A', value: 'a' }],
      },
    })

    const indicator = wrapper.find('[data-part="indicator"]')
    expect(indicator.exists()).toBe(true)
  })

  it('applies pill variant classes to root and indicator', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        intent: 'primary',
        options: [{ label: 'A', value: 'a' }],
        variant: 'pill',
      },
    })

    expect(wrapper.html()).toContain('border-primary-border')
    expect(wrapper.html()).toContain('bg-primary-fill-subtle')
    expect(wrapper.html()).not.toContain('border-b')
  })

  it('applies pill-subtle variant classes to root and indicator', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        intent: 'neutral',
        modelValue: 'a',
        options: [{ label: 'A', value: 'a' }],
        variant: 'pill-subtle',
      },
    })

    expect(wrapper.html()).toContain('border-neutral-border-subtle')
    expect(wrapper.html()).toContain('bg-neutral-surface-subtle')
    expect(wrapper.html()).toContain('bg-neutral-fill-subtle')
    expect(wrapper.html()).not.toContain('border-b')
  })

  it('applies line variant classes to root', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        intent: 'neutral',
        options: [{ label: 'A', value: 'a' }],
        variant: 'line',
      },
    })

    expect(wrapper.html()).toContain('border-b')
    expect(wrapper.html()).toContain('border-neutral-border-subtle')
  })

  it('applies intent classes to root', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        intent: 'accent',
        options: [{ label: 'A', value: 'a' }],
      },
    })

    expect(wrapper.html()).toContain('border-accent-border-subtle')
    expect(wrapper.html()).toContain('border-accent-fill')
  })

  it('applies size classes to root', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        options: [{ label: 'A', value: 'a' }],
        size: 'lg',
      },
    })

    expect(wrapper.html()).toContain('gap-1.5')
    expect(wrapper.html()).toContain('p-1.5')
  })

  it('renders without crashing when group is disabled', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        disabled: true,
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
        ],
      },
    })

    const items = wrapper.findAll('[data-part="item"]')
    expect(items).toHaveLength(2)
  })

  it('renders items with disabled option', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        options: [
          { label: 'A', value: 'a' },
          { disabled: true, label: 'B', value: 'b' },
        ],
      },
    })

    const items = wrapper.findAll('[data-part="item"]')
    expect(items).toHaveLength(2)
    expect(wrapper.text()).toContain('A')
    expect(wrapper.text()).toContain('B')
  })

  it('uses value prop as fallback for label', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        options: [{ value: 'fallback-label' }],
      },
    })

    expect(wrapper.text()).toContain('fallback-label')
  })

  it('uses RootProvider mode when value prop is provided', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'SegmentGroupProviderTest',
        components: { UISegmentGroup },
        setup() {
          const segmentGroup = useSegmentGroup()
          return { segmentGroup }
        },
        template: `
          <UISegmentGroup :value="segmentGroup" :options="[
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ]" />
        `,
      }),
    )

    expect(wrapper.exists()).toBe(true)
    const items = wrapper.findAll('[data-part="item"]')
    expect(items).toHaveLength(2)
  })

  it('forwards asChild in RootProvider mode', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'SegmentGroupProviderAsChildTest',
        components: { UISegmentGroup },
        setup() {
          const segmentGroup = useSegmentGroup()
          return { segmentGroup }
        },
        template: `
          <UISegmentGroup :value="segmentGroup" as-child :options="[
            { value: 'a', label: 'A' },
          ]" />
        `,
      }),
    )

    expect(wrapper.exists()).toBe(true)
  })

  it('forwards readOnly to the root and blocks selection changes', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        modelValue: 'a',
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
        ],
        readOnly: true,
      },
    })

    const root = wrapper.find('[role="radiogroup"]')
    expect(root.attributes('aria-readonly')).toBe('true')
    expect(wrapper.find('[data-part="item"]').attributes('data-readonly')).toBe('')

    const inputs = wrapper.findAll('input[type="radio"]')
    expect(inputs).toHaveLength(2)
    expect(inputs[1]!.attributes('disabled')).toBeDefined()
    await inputs[1]!.trigger('click')
    await nextTick()
    expect(wrapper.findAll('[data-part="item"]')[0]!.attributes('data-state')).toBe('checked')
    expect(wrapper.findAll('[data-part="item"]')[1]!.attributes('data-state')).not.toBe('checked')
  })

  it('forwards name and form to the hidden inputs', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        form: 'settings-form',
        name: 'framework',
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
        ],
      },
    })

    const inputs = wrapper.findAll('input[type="radio"]')
    expect(inputs).toHaveLength(2)
    for (const input of inputs) {
      expect(input.attributes('name')).toBe('framework')
      expect(input.attributes('form')).toBe('settings-form')
    }
  })

  it('does not emit an orphan aria-labelledby and forwards accessible names', async () => {
    const unnamed = await mountSuspended(UISegmentGroup, {
      props: { options: [{ label: 'A', value: 'a' }] },
    })
    expect(unnamed.find('[role="radiogroup"]').attributes('aria-labelledby')).toBeUndefined()

    const labelled = await mountSuspended(UISegmentGroup, {
      attrs: { 'aria-label': 'Framework' },
      props: { options: [{ label: 'A', value: 'a' }] },
    })
    const labelledRoot = labelled.find('[role="radiogroup"]')
    expect(labelledRoot.attributes('aria-label')).toBe('Framework')
    expect(labelledRoot.attributes('aria-labelledby')).toBeUndefined()

    const referenced = await mountSuspended(UISegmentGroup, {
      attrs: { 'aria-labelledby': 'framework-heading' },
      props: { options: [{ label: 'A', value: 'a' }] },
    })
    expect(referenced.find('[role="radiogroup"]').attributes('aria-labelledby')).toBe(
      'framework-heading',
    )
  })

  it('merges the ui.itemText slot class on the item text', async () => {
    const wrapper = await mountSuspended(UISegmentGroup, {
      props: {
        options: [{ label: 'A', value: 'a' }],
        ui: { itemText: 'custom-item-text' },
      },
    })

    expect(wrapper.find('[data-part="item-text"]').classes()).toContain('custom-item-text')
  })

  it('updates v-model when segment selection changes internally', async () => {
    const model = ref('a')

    const Controlled = defineComponent({
      name: 'SegmentGroupVModelUpdateTest',
      components: { UISegmentGroup },
      setup() {
        return { model }
      },
      template: `
        <UISegmentGroup v-model="model" :options="[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]" />
      `,
    })

    const wrapper = await mountSuspended(Controlled)

    const items = wrapper.findAll('[data-part="item"]')
    expect(items[0]!.attributes('data-state')).toBe('checked')

    const inputs = wrapper.findAll('input[type="radio"]')
    expect(inputs).toHaveLength(2)

    await inputs[1]!.trigger('click')
    await nextTick()
    await nextTick()

    expect(model.value).toBe('b')
    expect(items[1]!.attributes('data-state')).toBe('checked')
  })
})
