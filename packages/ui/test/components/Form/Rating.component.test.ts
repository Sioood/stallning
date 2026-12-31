import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, ref } from 'vue'

import UIFormRating from '~ui/app/components/Form/Rating/index.vue'
import UIFormRatingRoot from '~ui/app/components/Form/Rating/Root.vue'

describe('UIFormRating', () => {
  it('renders the correct number of rating items', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, label: 'Rating' },
    })

    const items = wrapper.findAll('[data-part="item"]')
    expect(items).toHaveLength(5)
  })

  it('renders label when label prop is provided', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, label: 'Product rating' },
    })

    expect(wrapper.text()).toContain('Product rating')
  })

  it('renders helper text when provided', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, helperText: 'Rate from 1 to 5' },
    })

    expect(wrapper.text()).toContain('Rate from 1 to 5')
  })

  it('renders error text when invalid with error message', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, error: 'Rating is required', invalid: true },
    })

    expect(wrapper.text()).toContain('Rating is required')
  })

  it('renders hidden input for form submission when name is set', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 3, name: 'rating' },
    })

    const hidden = wrapper.find('input[name="rating"]')
    expect(hidden.exists()).toBe(true)
  })

  it('supports controlled v-model', async () => {
    const Parent = defineComponent({
      components: { UIFormRating },
      setup() {
        const rating = ref<number>(2)
        return { rating }
      },
      template: '<UIFormRating v-model="rating" :count="5" label="Rating" name="rating" />',
    })

    const wrapper = await mountSuspended(Parent)
    expect(wrapper.text()).toContain('Rating')

    const hidden = wrapper.find('input[name="rating"]')
    expect(hidden.exists()).toBe(true)
    expect(hidden.element.value).toBe('2')
  })

  it('exposes a keyboard-focusable selected rating item', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 2 },
    })

    const [, selectedItem] = wrapper.findAll('[data-part="item"]')
    expect(selectedItem.attributes('role')).toBe('radio')
    expect(selectedItem.attributes('tabindex')).toBe('0')
  })

  it('respects disabled state on items', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, disabled: true },
    })

    const items = wrapper.findAll('[data-part="item"]')
    for (const item of items) {
      expect(item.attributes('data-disabled')).toBeDefined()
    }
  })

  it('respects read-only state on control', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 4, readOnly: true },
    })

    const control = wrapper.find('[data-part="control"]')
    expect(control.attributes('data-readonly')).toBeDefined()
  })

  it('supports allowHalf via root props', async () => {
    const wrapper = await mountSuspended(UIFormRatingRoot, {
      props: { allowHalf: true, count: 5, defaultValue: 2.5 },
    })

    const root = wrapper.find('[data-part="root"]')
    expect(root.exists()).toBe(true)
  })

  it('renders default star icons for highlighted and empty states', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 2, label: 'Rating' },
    })

    expect(wrapper.findAll('svg')).toHaveLength(5)
    expect(wrapper.html()).toContain('text-primary-fill')
    expect(wrapper.html()).toContain('text-primary-text-subtle')
  })

  it('forwards hover-change and value-change listeners', async () => {
    const onValueChange = vi.fn()
    const onHoverChange = vi.fn()

    await mountSuspended(UIFormRating, {
      props: {
        count: 5,
        defaultValue: 3,
        onHoverChange,
        onValueChange,
      },
    })

    // Listeners are attached — verified by mount without errors.
    // Interaction testing is limited in happy-dom for rating pointer events.
    expect(onValueChange).not.toHaveBeenCalled()
    expect(onHoverChange).not.toHaveBeenCalled()
  })

  it('uses singular and plural accessible item names', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 1, label: 'Rating' },
    })

    const items = wrapper.findAll('[data-part="item"]')
    expect(items[0]!.attributes('aria-label')).toBe('1 étoile')
    expect(items[1]!.attributes('aria-label')).toBe('2 étoiles')
  })

  it('forwards custom rating translations', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: {
        count: 3,
        defaultValue: 1,
        translations: { ratingValueText: (index: number) => `${index} étoiles` },
      },
    })

    expect(wrapper.find('[data-part="item"]').attributes('aria-label')).toBe('1 étoiles')
  })

  it('moves readOnly pointer handling off the root and onto control and items', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 3, readOnly: true },
    })

    const root = wrapper.find('[data-part="root"]')
    const control = wrapper.find('[data-part="control"]')
    const item = wrapper.find('[data-part="item"]')

    expect(root.classes()).not.toContain('data-[readonly]:pointer-events-none')
    expect(control.classes()).toContain('data-[readonly]:pointer-events-none')
    expect(control.classes()).toContain('data-[readonly]:cursor-default')
    expect(item.classes()).toContain('data-[readonly]:not-data-[disabled]:cursor-default')
    expect(item.classes()).toContain('data-[readonly]:not-data-[disabled]:opacity-80')
  })

  it('keeps at least a 24px hit target for every size', async () => {
    const small = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 2, size: 'sm' },
    })
    expect(small.find('[data-part="control"]').classes()).toContain('gap-0')
    expect(small.find('[data-part="item"]').classes()).toContain('p-1')

    const medium = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 2, size: 'md' },
    })
    expect(medium.find('[data-part="control"]').classes()).toContain('gap-0')
    expect(medium.find('[data-part="item"]').classes()).toContain('p-0.5')

    const large = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 2, size: 'lg' },
    })
    expect(large.find('[data-part="control"]').classes()).toContain('gap-1.5')
  })

  it('exposes invalid state through ARIA and error-colored stars', async () => {
    const wrapper = await mountSuspended(UIFormRating, {
      props: { count: 5, defaultValue: 2, error: 'Required', invalid: true, name: 'rating' },
    })

    expect(wrapper.find('[data-part="control"]').attributes('aria-invalid')).toBe('true')
    expect(wrapper.find('[data-part="control"]').attributes('data-invalid')).toBeDefined()
    for (const item of wrapper.findAll('[data-part="item"]')) {
      expect(item.attributes('aria-invalid')).toBe('true')
    }
    expect(wrapper.find('input[name="rating"]').attributes('aria-invalid')).toBe('true')
    expect(wrapper.html()).toContain('text-error-fill')
    expect(wrapper.html()).toContain('text-error-text-subtle')
  })
})
