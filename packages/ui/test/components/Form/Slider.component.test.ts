import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'

import Slider from '~ui/app/components/Form/Slider/index.vue'

describe('UIFormSlider', () => {
  it('updates its model value with ArrowLeft and ArrowRight', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'SliderKeyboardHarness',
        components: { Slider },
        setup() {
          const model = ref([50])
          return { model }
        },
        template: '<Slider v-model="model" label="Volume" :min="0" :max="100" :step="5" />',
      }),
      { attachTo: document.body },
    )

    const thumb = wrapper.get('[role="slider"]')
    thumb.element.focus()

    await thumb.trigger('keydown', { code: 'ArrowLeft', key: 'ArrowLeft' })
    await nextTick()
    expect(wrapper.vm.model).toEqual([45])

    await thumb.trigger('keydown', { code: 'ArrowRight', key: 'ArrowRight' })
    await nextTick()
    expect(wrapper.vm.model).toEqual([50])
  })

  it('merges consumer class with root classes', async () => {
    const wrapper = await mountSuspended(Slider, {
      attrs: { class: 'h-48 custom-slider' },
      props: { defaultValue: [30], label: 'Volume', orientation: 'vertical' },
    })

    const root = wrapper.find('[data-scope="slider"][data-part="root"]')
    expect(root.classes()).toContain('h-48')
    expect(root.classes()).toContain('custom-slider')
    expect(root.classes()).toContain('items-center')
  })

  it('exposes invalid state visually and via ARIA', async () => {
    const wrapper = await mountSuspended(Slider, {
      props: { defaultValue: [30], invalid: true, label: 'Volume' },
    })

    const thumb = wrapper.find('[role="slider"]')
    expect(thumb.attributes('aria-invalid')).toBe('true')
    expect(thumb.attributes('data-invalid')).toBeDefined()
    expect(wrapper.find('[data-part="range"]').classes().join(' ')).toMatch(/bg-error-fill/)
    expect(wrapper.find('[data-part="track"]').classes().join(' ')).toMatch(
      /bg-error-fill-subtle-hover/,
    )
    expect(thumb.classes().join(' ')).toMatch(/border-error-border/)
    expect(wrapper.find('[data-part="value-text"]').classes().join(' ')).toMatch(/text-error-text/)
  })

  it('exposes readOnly state via ARIA and visual classes', async () => {
    const wrapper = await mountSuspended(Slider, {
      props: { defaultValue: [40], label: 'Volume', readOnly: true },
    })

    const root = wrapper.find('[data-scope="slider"][data-part="root"]')
    const thumb = wrapper.find('[role="slider"]')
    expect(root.attributes('data-readonly')).toBeDefined()
    expect(thumb.attributes('aria-readonly')).toBe('true')
    expect(thumb.attributes('data-readonly')).toBeDefined()
    expect(thumb.classes()).toContain('data-[readonly]:not-data-[disabled]:cursor-default')
    expect(thumb.classes().join(' ')).toMatch(
      /data-\[readonly\]:not-data-\[disabled\]:not-data-\[invalid\]:bg-neutral-fill-subtle/,
    )
  })

  it('attenuates label, value, track and range when disabled', async () => {
    const wrapper = await mountSuspended(Slider, {
      props: { defaultValue: [40], disabled: true, label: 'Volume' },
    })

    expect(wrapper.find('[data-part="label"]').classes()).toContain('opacity-[0.85]')
    expect(wrapper.find('[data-part="label"]').classes()).toContain(
      'data-[disabled]:text-neutral-text-subtle',
    )
    expect(wrapper.find('[data-part="value-text"]').classes()).toContain('opacity-[0.85]')
    for (const part of ['track', 'range']) {
      expect(wrapper.find(`[data-part="${part}"]`).classes()).toContain('opacity-50')
    }
  })
})
