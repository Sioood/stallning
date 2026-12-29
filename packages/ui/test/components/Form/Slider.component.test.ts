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
})
