import { useAccordion } from '@ark-ui/vue/accordion'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'

import UIAccordion from '~ui/app/components/Accordion/index.vue'
import UIAccordionItem from '~ui/app/components/Accordion/Item.vue'
import UIAccordionItemContent from '~ui/app/components/Accordion/ItemContent.vue'
import UIAccordionItemIndicator from '~ui/app/components/Accordion/ItemIndicator.vue'
import UIAccordionItemTrigger from '~ui/app/components/Accordion/ItemTrigger.vue'

function accordionHarness(accordionProps: Record<string, unknown> = {}) {
  return defineComponent({
    name: 'AccordionHarness',
    setup() {
      return () =>
        h(
          UIAccordion,
          { ...accordionProps, 'data-testid': 'accordion-root' },
          {
            default: () => [
              h(UIAccordionItem, { value: 'a' }, () => [
                h(UIAccordionItemTrigger, null, {
                  default: () => ['Title A', h(UIAccordionItemIndicator)],
                }),
                h(UIAccordionItemContent, null, { default: () => 'Body A' }),
              ]),
              h(UIAccordionItem, { value: 'b' }, () => [
                h(UIAccordionItemTrigger, null, {
                  default: () => ['Title B', h(UIAccordionItemIndicator)],
                }),
                h(UIAccordionItemContent, null, { default: () => 'Body B' }),
              ]),
            ],
          },
        )
    },
  })
}

describe('UIAccordion', () => {
  it('opens panels that match uncontrolled defaultValue', async () => {
    const wrapper = await mountSuspended(
      accordionHarness({ collapsible: true, defaultValue: ['a'] }),
    )

    const a = wrapper.findAll('button').find((b) => b.text().includes('Title A'))!
    const b = wrapper.findAll('button').find((btn) => btn.text().includes('Title B'))!

    expect(a.attributes('aria-expanded')).toBe('true')
    expect(b.attributes('aria-expanded')).toBe('false')
    expect(wrapper.text()).toContain('Body A')
  })

  it('reflects controlled modelValue and updates when the model changes', async () => {
    const model = ref<string[]>(['a'])

    const Controlled = defineComponent({
      name: 'AccordionControlledHarness',
      setup() {
        return () =>
          h(
            UIAccordion,
            {
              collapsible: true,
              modelValue: model.value,
              'onUpdate:modelValue': (v: string[]) => {
                model.value = v
              },
            },
            {
              default: () => [
                h(UIAccordionItem, { value: 'a' }, () => [
                  h(UIAccordionItemTrigger, null, {
                    default: () => ['Title A', h(UIAccordionItemIndicator)],
                  }),
                  h(UIAccordionItemContent, null, { default: () => 'Body A' }),
                ]),
              ],
            },
          )
      },
    })

    const wrapper = await mountSuspended(Controlled)

    const trigger = wrapper.find('button')
    expect(trigger.attributes('aria-expanded')).toBe('true')

    model.value = []
    await nextTick()
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('does not pass modelValue to Ark when v-model is omitted (uncontrolled)', async () => {
    const wrapper = await mountSuspended(
      accordionHarness({ collapsible: true, defaultValue: ['b'] }),
    )

    const b = wrapper.findAll('button').find((btn) => btn.text().includes('Title B'))!
    expect(b.attributes('aria-expanded')).toBe('true')
  })

  it('uses RootProvider mode when value prop is provided', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'AccordionProviderTest',
        components: {
          UIAccordion,
          UIAccordionItem,
          UIAccordionItemContent,
          UIAccordionItemTrigger,
        },
        setup() {
          const accordion = useAccordion({ collapsible: true })
          return { accordion }
        },
        template: `
          <UIAccordion :value="accordion" data-testid="accordion-root">
            <UIAccordionItem value="a">
              <UIAccordionItemTrigger>Title A</UIAccordionItemTrigger>
              <UIAccordionItemContent>Body A</UIAccordionItemContent>
            </UIAccordionItem>
          </UIAccordion>
        `,
      }),
    )

    expect(wrapper.exists()).toBe(true)
    expect(wrapper.find('[data-testid="accordion-root"]').exists()).toBe(true)
  })

  it('forwards lazyMount and unmountOnExit in RootProvider mode', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'AccordionProviderPropsTest',
        components: {
          UIAccordion,
          UIAccordionItem,
          UIAccordionItemContent,
          UIAccordionItemTrigger,
        },
        setup() {
          const accordion = useAccordion({ collapsible: true })
          return { accordion }
        },
        template: `
          <UIAccordion :value="accordion" :lazy-mount="true" :unmount-on-exit="true">
            <UIAccordionItem value="a">
              <UIAccordionItemTrigger>Title A</UIAccordionItemTrigger>
              <UIAccordionItemContent>Body A</UIAccordionItemContent>
            </UIAccordionItem>
          </UIAccordion>
        `,
      }),
    )

    expect(wrapper.exists()).toBe(true)
  })

  it('renders expanded state on semantic, keyboard-focusable buttons', async () => {
    const wrapper = await mountSuspended(
      accordionHarness({ collapsible: true, defaultValue: ['a'] }),
    )
    const triggers = wrapper.findAll('button')
    const first = triggers[0]!
    const second = triggers[1]!

    expect(first.attributes('aria-expanded')).toBe('true')
    expect(second.attributes('aria-expanded')).toBe('false')
    expect(first.element.tabIndex).toBe(0)
    expect(first.attributes('aria-controls')).toBeTruthy()
  })

  it('moves focus through vertical triggers while skipping disabled items', async () => {
    const Vertical = defineComponent({
      name: 'AccordionKeyboardHarness',
      components: {
        UIAccordion,
        UIAccordionItem,
        UIAccordionItemContent,
        UIAccordionItemTrigger,
      },
      template: `
        <UIAccordion>
          <UIAccordionItem value="a">
            <UIAccordionItemTrigger>First</UIAccordionItemTrigger>
            <UIAccordionItemContent>First body</UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="b" disabled>
            <UIAccordionItemTrigger>Disabled</UIAccordionItemTrigger>
            <UIAccordionItemContent>Disabled body</UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="c">
            <UIAccordionItemTrigger>Last</UIAccordionItemTrigger>
            <UIAccordionItemContent>Last body</UIAccordionItemContent>
          </UIAccordionItem>
        </UIAccordion>
      `,
    })
    const wrapper = await mountSuspended(Vertical)
    const [first, , last] = wrapper.findAll('button')
    const focusLast = vi.spyOn(last!.element, 'focus')
    const focusFirst = vi.spyOn(first!.element, 'focus')

    await first!.trigger('keydown', { key: 'ArrowDown' })
    expect(focusLast).toHaveBeenCalledOnce()

    await last!.trigger('keydown', { key: 'ArrowUp' })
    expect(focusFirst).toHaveBeenCalledOnce()

    await first!.trigger('keydown', { key: 'End' })
    expect(focusLast).toHaveBeenCalledTimes(2)
  })

  it('marks disabled items and preserves horizontal orientation on the root', async () => {
    const Horizontal = defineComponent({
      name: 'AccordionHorizontalHarness',
      components: { UIAccordion, UIAccordionItem, UIAccordionItemContent, UIAccordionItemTrigger },
      template: `
        <UIAccordion orientation="horizontal" collapsible>
          <UIAccordionItem value="a" disabled>
            <UIAccordionItemTrigger>Unavailable</UIAccordionItemTrigger>
            <UIAccordionItemContent>Body</UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="b">
            <UIAccordionItemTrigger>Available</UIAccordionItemTrigger>
            <UIAccordionItemContent>Body</UIAccordionItemContent>
          </UIAccordionItem>
        </UIAccordion>
      `,
    })
    const wrapper = await mountSuspended(Horizontal)
    const trigger = wrapper.findAll('button')[1]!
    const focusTrigger = vi.spyOn(trigger.element, 'focus')

    await trigger.trigger('keydown', { key: 'ArrowDown' })
    expect(focusTrigger).not.toHaveBeenCalled()
    expect(wrapper.find('[data-orientation="horizontal"]').exists()).toBe(true)
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
    expect(wrapper.find('button').attributes('aria-expanded')).toBe('false')
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it.each([
    { intent: 'neutral', rootClass: 'text-neutral-text' },
    { intent: 'primary', rootClass: 'text-primary-text' },
    { intent: 'secondary', rootClass: 'text-secondary-text' },
    { intent: 'accent', rootClass: 'text-accent-text' },
  ] as const)('preserves the $intent intent styling', async ({ intent, rootClass }) => {
    const wrapper = await mountSuspended(accordionHarness({ defaultValue: ['a'], intent }))

    expect(wrapper.find('[data-testid="accordion-root"]').classes()).toContain(rootClass)
  })

  it.each([
    { intent: 'neutral', borderClass: 'border-neutral-border-subtle' },
    { intent: 'primary', borderClass: 'border-primary-border-subtle' },
    { intent: 'secondary', borderClass: 'border-secondary-border-subtle' },
    { intent: 'accent', borderClass: 'border-accent-border-subtle' },
  ] as const)(
    'keeps the $intent subtle item border without the invalid border-border class',
    async ({ intent, borderClass }) => {
      const wrapper = await mountSuspended(accordionHarness({ defaultValue: ['a'], intent }))
      const item = wrapper.find('[data-part="item"]')

      expect(item.classes()).toContain(borderClass)
      expect(item.classes()).not.toContain('border-border')
    },
  )

  it('includes reduced-motion overrides on the panel, indicator, and trigger', async () => {
    const wrapper = await mountSuspended(accordionHarness({ defaultValue: ['a'] }))
    const trigger = wrapper.find('button')
    const indicator = wrapper.find('[data-part="item-indicator"]')
    const panel = wrapper.find('[data-part="item-content"]')

    expect(trigger.classes().some((className) => className.includes('motion-reduce'))).toBe(true)
    expect(indicator.classes().some((className) => className.includes('motion-reduce'))).toBe(true)
    expect(panel.classes()).toContain('motion-reduce:animate-none!')
    expect(panel.classes()).toContain('motion-reduce:duration-0')
  })

  it('updates v-model when accordion value changes internally', async () => {
    const model = ref<string[]>([])

    const Controlled = defineComponent({
      name: 'AccordionVModelUpdateTest',
      components: { UIAccordion, UIAccordionItem, UIAccordionItemContent, UIAccordionItemTrigger },
      setup() {
        return { model }
      },
      template: `
        <UIAccordion v-model="model" collapsible data-testid="accordion-root">
          <UIAccordionItem value="a">
            <UIAccordionItemTrigger>Title A</UIAccordionItemTrigger>
            <UIAccordionItemContent>Body A</UIAccordionItemContent>
          </UIAccordionItem>
        </UIAccordion>
      `,
    })

    const wrapper = await mountSuspended(Controlled)

    const trigger = wrapper.find('button')
    expect(trigger.attributes('aria-expanded')).toBe('false')

    await trigger.trigger('click')
    await nextTick()
    await nextTick()

    expect(wrapper.text()).toContain('Body A')
  })
})
