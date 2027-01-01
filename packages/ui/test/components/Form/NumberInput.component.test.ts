import { useNumberInput } from '@ark-ui/vue/number-input'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'

import NumberInput from '~ui/app/components/Form/NumberInput.vue'

describe('UIFormNumberInput', () => {
  it('renders with label', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        label: 'Quantity',
        max: 100,
        min: 0,
      },
    })

    expect(wrapper.text()).toContain('Quantity')
    expect(wrapper.find('input').exists()).toBe(true)
  })

  it('supports provider keyboard interaction and custom data attributes', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'NumberInputProviderHarness',
        components: { NumberInput },
        setup() {
          const api = useNumberInput({ defaultValue: '10', step: 5 })
          return { api }
        },
        template: '<NumberInput :value="api" data-testid="number-input" />',
      }),
      { attachTo: document.body },
    )

    const input = wrapper.find('[data-testid="number-input"] input')

    expect(wrapper.find('[data-testid="number-input"]').exists()).toBe(true)
    expect(input.element.value).toBe('10')

    input.element.focus()
    await input.trigger('keydown', { code: 'ArrowUp', key: 'ArrowUp' })
    await nextTick()

    expect(input.element.value).toBe('15')
  })

  it('renders with default value', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        defaultValue: '25',
        label: 'Age',
        max: 100,
        min: 0,
      },
    })

    const input = wrapper.find('input')
    expect(input.element.value).toBe('25')
  })

  it('shows increment and decrement buttons', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        label: 'Count',
        max: 100,
        min: 0,
      },
    })

    const buttons = wrapper.findAll('button')
    // Should have at least 2 buttons (decrement and increment)
    expect(buttons.length).toBeGreaterThanOrEqual(2)
  })

  it('renders with helper text', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        helperText: 'Between 0 and 100',
        label: 'Score',
        max: 100,
        min: 0,
      },
    })

    expect(wrapper.text()).toContain('Between 0 and 100')
  })

  it('renders as disabled', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        disabled: true,
        label: 'Disabled',
        max: 100,
        min: 0,
      },
    })

    const input = wrapper.find('input')
    expect(input.attributes('disabled')).toBeDefined()
  })

  it('renders as read-only', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        defaultValue: '42',
        label: 'Read-only',
        max: 100,
        min: 0,
        readOnly: true,
      },
    })

    const input = wrapper.find('input')
    expect(input.attributes('readonly')).toBeDefined()
  })

  it('renders with error message', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        error: 'Must be between 0 and 100',
        invalid: true,
        label: 'Invalid',
        max: 100,
        min: 0,
      },
    })

    expect(wrapper.text()).toContain('Must be between 0 and 100')
  })

  it('renders with leading icon span', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        label: 'With icon',
        leading: true,
        leadingIcon: 'tabler:coins',
        max: 100,
        min: 0,
      },
    })

    // The icon renders inside an aria-hidden span
    const leadingSpan = wrapper.find('span[aria-hidden="true"]')
    expect(leadingSpan.exists()).toBe(true)
  })

  it('routes aria-label and aria-labelledby to the spinbutton input', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      props: {
        label: 'Guests',
        max: 12,
        min: 1,
      },
      attrs: {
        'aria-label': 'Guests count',
        'aria-labelledby': 'external-label',
      },
    })

    const root = wrapper.find('[data-part="root"]')
    const input = wrapper.find('input')

    expect(root.attributes('aria-label')).toBeUndefined()
    expect(root.attributes('aria-labelledby')).toBeUndefined()
    expect(input.attributes('aria-label')).toBe('Guests count')
    expect(input.attributes('aria-labelledby')).toBe('external-label')
  })

  it('renders an input that accepts focus', async () => {
    const wrapper = await mountSuspended(NumberInput, {
      attachTo: document.body,
      props: {
        label: 'Focusable',
        max: 100,
        min: 0,
      },
    })

    const input = wrapper.find('input')
    expect(input.exists()).toBe(true)
    // Input is focusable (not disabled or read-only)
    expect(input.attributes('disabled')).toBeUndefined()
    expect(input.attributes('readonly')).toBeUndefined()
  })

  it('exposes getControlElement via ref', async () => {
    const componentRef = ref<InstanceType<typeof NumberInput> | null>(null)

    const wrapper = await mountSuspended(
      defineComponent({
        name: 'NumberInputRefTest',
        components: { NumberInput },
        setup() {
          return { componentRef }
        },
        template: `
          <NumberInput ref="componentRef" label="Ref Test" />
        `,
      }),
    )

    const vm = wrapper.vm as unknown as {
      componentRef: { getControlElement: () => HTMLInputElement | null }
    }
    const el = vm.componentRef.getControlElement()
    expect(el).toBeInstanceOf(HTMLInputElement)
  })

  it('exposes focus method via ref', async () => {
    const componentRef = ref<InstanceType<typeof NumberInput> | null>(null)

    const wrapper = await mountSuspended(
      defineComponent({
        name: 'NumberInputFocusTest',
        components: { NumberInput },
        setup() {
          return { componentRef }
        },
        template: `
          <NumberInput ref="componentRef" label="Focus Test" />
        `,
      }),
      { attachTo: document.body },
    )

    const vm = wrapper.vm as unknown as { componentRef: { focus: () => void } }
    vm.componentRef.focus()
    await wrapper.vm.$nextTick()

    const el = vm.componentRef.getControlElement()
    expect(document.activeElement).toBe(el)
  })
})
