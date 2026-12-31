import { useTabs } from '@ark-ui/vue/tabs'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'

import UITabsContent from '~ui/app/components/Tabs/Content.vue'
import UITabs from '~ui/app/components/Tabs/index.vue'
import UITabsRoot from '~ui/app/components/Tabs/Root.vue'
import UITabsTrigger from '~ui/app/components/Tabs/Trigger.vue'

describe('UITabs', () => {
  it('renders the correct number of triggers from options prop', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
          { label: 'C', value: 'c' },
        ],
      },
    })

    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers).toHaveLength(3)
  })

  it('renders trigger labels correctly', async () => {
    const wrapper = await mountSuspended(UITabs, {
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

  it('sets the initial modelValue as selected', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        modelValue: 'b',
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
        ],
      },
    })

    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers[1]!.attributes('data-selected')).toBe('')
  })

  it('renders the indicator element', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        modelValue: 'a',
        options: [{ label: 'A', value: 'a' }],
      },
    })

    const indicator = wrapper.find('[data-part="indicator"]')
    expect(indicator.exists()).toBe(true)
  })

  it('applies intent classes to list', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        intent: 'accent',
        options: [{ label: 'A', value: 'a' }],
      },
    })

    expect(wrapper.html()).toContain('border-accent-border-subtle')
    expect(wrapper.html()).toContain('border-accent-fill')
  })

  it('applies size classes to list', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [{ label: 'A', value: 'a' }],
        size: 'lg',
      },
    })

    expect(wrapper.html()).toContain('gap-1.5')
    expect(wrapper.html()).toContain('p-1.5')
  })

  it('applies orientation classes to list', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [{ label: 'A', value: 'a' }],
        orientation: 'vertical' as const,
      },
    })

    const list = wrapper.find('[data-part="list"]')
    expect(list.classes()).toContain('flex-col')
  })

  it('renders without crashing when tabs are disabled', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        disabled: true,
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
        ],
      },
    })

    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers).toHaveLength(2)
  })

  it('renders triggers with disabled option', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [
          { label: 'A', value: 'a' },
          { disabled: true, label: 'B', value: 'b' },
        ],
      },
    })

    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers).toHaveLength(2)
    expect(wrapper.text()).toContain('A')
    expect(wrapper.text()).toContain('B')
  })

  it('renders custom slot content', async () => {
    const wrapper = await mountSuspended(UITabs, {
      global: {
        components: {
          UITabsContent,
          UITabsTrigger,
        },
      },
      slots: {
        default: `
          <UITabsTrigger value="custom">Custom Tab</UITabsTrigger>
          <UITabsContent value="custom">Custom Content</UITabsContent>
        `,
      },
    })

    expect(wrapper.text()).toContain('Custom Tab')
    expect(wrapper.text()).toContain('Custom Content')
  })

  it('renders UITabsRoot for manual composition', async () => {
    const wrapper = await mountSuspended(UITabsRoot, {
      global: {
        components: { UITabsContent, UITabsTrigger },
      },
      props: { modelValue: 'a' },
      slots: {
        default: `
          <UITabsTrigger value="a">A</UITabsTrigger>
          <UITabsContent value="a">Panel A</UITabsContent>
        `,
      },
    })

    expect(wrapper.text()).toContain('A')
    expect(wrapper.text()).toContain('Panel A')
  })

  it('renders option icons when provided', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [
          { icon: 'tabler:home', label: 'Home', value: 'home' },
          { icon: 'tabler:search', label: 'Search', value: 'search' },
        ],
      },
    })

    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers).toHaveLength(2)
    for (const trigger of triggers) {
      expect(trigger.find('svg').exists()).toBe(true)
      expect(trigger.classes()).toContain('inline-flex')
      expect(trigger.classes()).toContain('whitespace-nowrap')
      expect(trigger.find('.truncate').exists()).toBe(true)
    }
  })

  it('uses value prop as fallback for label', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [{ value: 'fallback-label' }],
      },
    })

    expect(wrapper.text()).toContain('fallback-label')
  })

  it('uses RootProvider mode when value prop is provided', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'TabsProviderTest',
        components: { UITabs },
        setup() {
          const tabs = useTabs()
          return { tabs }
        },
        template: `
          <UITabs :value="tabs" :options="[
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ]" />
        `,
      }),
    )

    expect(wrapper.exists()).toBe(true)
    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers).toHaveLength(2)
  })

  it('forwards lazyMount and unmountOnExit in RootProvider mode', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'TabsProviderPropsTest',
        components: { UITabs },
        setup() {
          const tabs = useTabs()
          return { tabs }
        },
        template: `
          <UITabs :value="tabs" :lazy-mount="true" :unmount-on-exit="true" :options="[
            { value: 'a', label: 'A' },
          ]" />
        `,
      }),
    )

    expect(wrapper.exists()).toBe(true)
  })

  it('does not render content panels when renderContent is false', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
        ],
        modelValue: 'a',
        renderContent: false,
      },
    })

    expect(wrapper.findAll('[data-part="content"]')).toHaveLength(0)
    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers).toHaveLength(2)
    expect(wrapper.find('[role="tablist"]').exists()).toBe(false)

    for (const trigger of triggers) {
      expect(trigger.element.tagName).toBe('BUTTON')
      expect(trigger.attributes('role')).toBeUndefined()
      expect(trigger.attributes('aria-controls')).toBeUndefined()
    }
    expect(triggers[0]!.attributes('aria-current')).toBe('true')
    expect(triggers[1]!.attributes('aria-current')).toBeUndefined()
  })

  it('updates v-model when a navigation trigger is clicked', async () => {
    const model = ref('a')

    const Controlled = defineComponent({
      name: 'TabsNavigationVModelTest',
      components: { UITabs },
      setup() {
        return { model }
      },
      template: `
        <UITabs v-model="model" :render-content="false" :options="[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]" />
      `,
    })

    const wrapper = await mountSuspended(Controlled)

    const triggers = wrapper.findAll('[data-part="trigger"]')
    await triggers[1]!.trigger('click')
    await nextTick()

    expect(model.value).toBe('b')
    expect(triggers[1]!.attributes('data-selected')).toBe('')
    expect(triggers[1]!.attributes('aria-current')).toBe('true')
  })

  it('keeps tab semantics when renderContent is false but manual panels are provided', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'TabsManualPanelsTest',
        components: { UITabs, UITabsContent },
        template: `
          <UITabs
            :model-value="'a'"
            :render-content="false"
            :options="[{ value: 'a', label: 'A' }]"
          >
            <UITabsContent value="a">Panel A</UITabsContent>
          </UITabs>
        `,
      }),
    )

    const trigger = wrapper.find('[data-part="trigger"]')
    expect(trigger.attributes('role')).toBe('tab')
    const controls = trigger.attributes('aria-controls')
    expect(controls).toBeTruthy()
    expect(wrapper.find(`#${CSS.escape(controls!)}`).exists()).toBe(true)
  })

  it('hides labels when hideLabel is set on an option', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [
          { hideLabel: true, icon: 'tabler:home', label: 'Home', value: 'home' },
          { icon: 'tabler:user', label: 'Profile', value: 'profile' },
        ],
      },
    })

    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers[0]!.text()).toBe('')
    expect(triggers[0]!.find('.truncate').exists()).toBe(false)
    expect(triggers[1]!.text()).toContain('Profile')
  })

  it('applies stacked trigger layout classes', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        options: [{ icon: 'tabler:target', label: 'Goals', value: 'goals' }],
        triggerLayout: 'stacked',
      },
    })

    const trigger = wrapper.find('[data-part="trigger"]')
    expect(trigger.classes()).toContain('flex-col')
    expect(trigger.classes()).toContain('items-center')
  })

  it('renders a link when option has an external to', async () => {
    const wrapper = await mountSuspended(UITabs, {
      props: {
        modelValue: 'home',
        options: [{ label: 'Home', to: 'https://example.com/home', value: 'home' }],
        renderContent: false,
      },
    })

    const link = wrapper.find('a[href="https://example.com/home"]')
    expect(link.exists()).toBe(true)
    expect(link.attributes('data-part')).toBe('trigger')
    expect(link.attributes('role')).toBeUndefined()
    expect(link.attributes('aria-controls')).toBeUndefined()
    expect(link.attributes('aria-current')).toBe('page')
  })

  it('updates v-model when tab selection changes internally', async () => {
    const model = ref('a')

    const Controlled = defineComponent({
      name: 'TabsVModelUpdateTest',
      components: { UITabs },
      setup() {
        return { model }
      },
      template: `
        <UITabs v-model="model" :options="[
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
        ]" />
      `,
    })

    const wrapper = await mountSuspended(Controlled)

    const triggers = wrapper.findAll('[data-part="trigger"]')
    expect(triggers[0]!.attributes('data-selected')).toBe('')

    await triggers[1]!.trigger('click')
    await nextTick()
    await nextTick()

    expect(model.value).toBe('b')
    expect(triggers[1]!.attributes('data-selected')).toBe('')
  })

  it('moves focus and selection through horizontal keyboard navigation', async () => {
    const wrapper = await mountSuspended(UITabs, {
      attachTo: document.body,
      props: {
        modelValue: 'a',
        options: [
          { label: 'A', value: 'a' },
          { disabled: true, label: 'B', value: 'b' },
          { label: 'C', value: 'c' },
        ],
      },
    })

    const triggers = wrapper.findAll('[data-part="trigger"]')
    const first = triggers[0]!
    const disabled = triggers[1]!
    const last = triggers[2]!
    const panelFor = (trigger: (typeof triggers)[number]) =>
      document.getElementById(trigger.attributes('aria-controls')!)

    expect(first.attributes('tabindex')).toBe('0')
    expect(disabled.attributes('tabindex')).toBe('-1')
    expect(first.attributes('aria-selected')).toBe('true')
    expect(panelFor(first)?.getAttribute('aria-labelledby')).toBe(first.attributes('id'))

    first.element.focus()
    await first.trigger('keydown', { key: 'ArrowRight' })
    await expect.poll(() => document.activeElement).toBe(last.element)
    await expect.poll(() => last.attributes('aria-selected')).toBe('true')
    await expect.poll(() => first.attributes('aria-selected')).toBe('false')
    await expect
      .poll(() => panelFor(last)?.getAttribute('aria-labelledby'))
      .toBe(last.attributes('id'))

    await last.trigger('keydown', { key: 'ArrowRight' })
    await expect.poll(() => document.activeElement).toBe(first.element)
    await expect.poll(() => first.attributes('aria-selected')).toBe('true')
    await expect
      .poll(() => panelFor(first)?.getAttribute('aria-labelledby'))
      .toBe(first.attributes('id'))

    await first.trigger('keydown', { key: 'ArrowLeft' })
    await expect.poll(() => document.activeElement).toBe(last.element)
    await expect.poll(() => last.attributes('aria-selected')).toBe('true')
    await expect
      .poll(() => panelFor(last)?.getAttribute('aria-labelledby'))
      .toBe(last.attributes('id'))

    await last.trigger('keydown', { key: 'Home' })
    await expect.poll(() => document.activeElement).toBe(first.element)
    await expect.poll(() => first.attributes('aria-selected')).toBe('true')

    await first.trigger('keydown', { key: 'End' })
    await expect.poll(() => document.activeElement).toBe(last.element)
    await expect.poll(() => last.attributes('aria-selected')).toBe('true')
    wrapper.unmount()
  })

  it('forwards fallthrough attrs and consumer click in navigation mode', async () => {
    const onClick = vi.fn()

    const wrapper = await mountSuspended(
      defineComponent({
        name: 'TabsNavigationAttrsTest',
        components: { UITabsRoot, UITabsTrigger },
        setup() {
          return { onClick }
        },
        template: `
          <UITabsRoot :model-value="'a'" :navigation="true">
            <UITabsTrigger
              id="custom-alpha"
              value="a"
              aria-label="Alpha"
              data-testid="alpha"
              title="Alpha tab"
              @click="onClick"
            >
              A
            </UITabsTrigger>
          </UITabsRoot>
        `,
      }),
    )

    const trigger = wrapper.get('[data-testid="alpha"]')
    expect(trigger.element.tagName).toBe('BUTTON')
    expect(trigger.attributes('id')).toBe('custom-alpha')
    expect(trigger.attributes('aria-label')).toBe('Alpha')
    expect(trigger.attributes('title')).toBe('Alpha tab')

    await trigger.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('forwards fallthrough attrs to navigation anchors', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'TabsNavigationAnchorAttrsTest',
        components: { UITabsRoot, UITabsTrigger },
        template: `
          <UITabsRoot :model-value="'/'" :navigation="true">
            <UITabsTrigger
              value="/"
              to="/"
              aria-label="Home"
              data-testid="home-link"
              title="Home page"
            >
              Home
            </UITabsTrigger>
          </UITabsRoot>
        `,
      }),
    )

    const link = wrapper.get('[data-testid="home-link"]')
    expect(link.element.tagName).toBe('A')
    expect(link.attributes('href')).toBe('/')
    expect(link.attributes('aria-label')).toBe('Home')
    expect(link.attributes('title')).toBe('Home page')
    expect(link.attributes('id')).toBeTruthy()
  })

  it('moves focus on vertical arrows without selecting in manual activation mode', async () => {
    const wrapper = await mountSuspended(UITabs, {
      attachTo: document.body,
      props: {
        activationMode: 'manual',
        modelValue: 'a',
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b' },
          { label: 'C', value: 'c' },
        ],
        orientation: 'vertical',
      },
    })

    const triggers = wrapper.findAll('[data-part="trigger"]')
    const first = triggers[0]!
    const second = triggers[1]!
    const last = triggers[2]!

    first.element.focus()
    await first.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(first.element)

    await first.trigger('keydown', { key: 'ArrowDown' })
    await expect.poll(() => document.activeElement).toBe(second.element)
    expect(first.attributes('aria-selected')).toBe('true')
    expect(second.attributes('aria-selected')).toBe('false')

    await second.trigger('keydown', { key: 'ArrowUp' })
    await expect.poll(() => document.activeElement).toBe(first.element)

    await first.trigger('keydown', { key: 'End' })
    await expect.poll(() => document.activeElement).toBe(last.element)
    expect(first.attributes('aria-selected')).toBe('true')
    wrapper.unmount()
  })
})
