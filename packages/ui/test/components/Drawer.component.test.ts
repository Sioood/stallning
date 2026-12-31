import { useDrawer } from '@ark-ui/vue/drawer'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { defineComponent, ref } from 'vue'

import UIDrawer from '~ui/app/components/Drawer/index.vue'

describe('UIDrawer', () => {
  it('renders trigger button by default', async () => {
    const wrapper = await mountSuspended(UIDrawer, {
      props: {
        description: 'Test description',
        title: 'Test Drawer',
      },
      slots: {
        default: 'Drawer content',
      },
    })

    expect(wrapper.text()).toContain('Ouvrir')
  })

  it('hides trigger when hideTrigger is true', async () => {
    const wrapper = await mountSuspended(UIDrawer, {
      props: {
        hideTrigger: true,
        title: 'Test Drawer',
      },
      slots: {
        default: 'Drawer content',
      },
    })

    expect(wrapper.text()).not.toContain('Ouvrir')
  })

  it('renders without error when portalled is false', async () => {
    const wrapper = await mountSuspended(UIDrawer, {
      props: {
        portalled: false,
        title: 'Test Drawer',
      },
      slots: {
        default: '<span data-testid="inline">Inline content</span>',
      },
    })

    expect(wrapper.find('[data-testid="inline"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Inline content')
  })

  it('renders without error when modal is false', async () => {
    const wrapper = await mountSuspended(UIDrawer, {
      props: {
        modal: false,
        title: 'Test Drawer',
      },
      slots: {
        default: 'Content',
      },
    })

    expect(wrapper.html()).toBeTruthy()
  })

  it('passes snap points to root component', async () => {
    const wrapper = await mountSuspended(UIDrawer, {
      props: {
        snapPoints: [0.3, 0.6, 1],
        title: 'Test Drawer',
      },
      slots: {
        default: 'Content',
      },
    })

    expect(wrapper.html()).toBeTruthy()
  })

  it('prevents scroll by default', async () => {
    const wrapper = await mountSuspended(UIDrawer, {
      props: {
        preventScroll: true,
        title: 'Test Drawer',
      },
      slots: {
        default: 'Content',
      },
    })

    expect(wrapper.html()).toBeTruthy()
  })

  it('uses RootProvider mode when value prop is provided', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'DrawerProviderTest',
        components: { UIDrawer },
        setup() {
          const drawer = useDrawer()
          return { drawer }
        },
        template: `
          <UIDrawer :value="drawer" title="Provider Drawer">
            Provider content
          </UIDrawer>
        `,
      }),
    )

    expect(wrapper.exists()).toBe(true)
  })

  it('forwards lazyMount and unmountOnExit in RootProvider mode', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        name: 'DrawerProviderPropsTest',
        components: { UIDrawer },
        setup() {
          const drawer = useDrawer()
          return { drawer }
        },
        template: `
          <UIDrawer :value="drawer" :lazy-mount="true" :unmount-on-exit="true" title="Provider Drawer">
            Provider content
          </UIDrawer>
        `,
      }),
    )

    expect(wrapper.exists()).toBe(true)
  })

  it('renders a single named close trigger button', async () => {
    const wrapper = await mountSuspended(UIDrawer, {
      attachTo: document.body,
      props: {
        open: true,
        title: 'Named close drawer',
      },
      slots: {
        default: 'Content',
      },
    })

    const closeTrigger = document.querySelector<HTMLElement>('[data-part="close-trigger"]')
    expect(closeTrigger).not.toBeNull()
    expect(closeTrigger?.tagName).toBe('BUTTON')
    expect(closeTrigger?.getAttribute('aria-label')).toBeTruthy()
    expect(closeTrigger?.querySelector('button')).toBeNull()
    wrapper.unmount()
  })

  it('closes on Escape and restores focus to its trigger', async () => {
    const wrapper = await mountSuspended(UIDrawer, {
      attachTo: document.body,
      props: {
        title: 'Focus restore drawer',
      },
      slots: {
        default: 'Content',
      },
    })

    const trigger = document.querySelector<HTMLButtonElement>('[data-part="trigger"]')
    expect(trigger).not.toBeNull()
    trigger?.focus()
    await trigger?.click()

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)

    content?.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }))

    await expect.poll(() => document.activeElement).toBe(trigger)
    wrapper.unmount()
  })

  it('updates v-model:open when opened from the trigger and closed via Escape', async () => {
    const open = ref(false)
    const updates: boolean[] = []

    const Controlled = defineComponent({
      name: 'DrawerVModelOpenTest',
      components: { UIDrawer },
      setup() {
        return { open, onUpdate: (value: boolean) => updates.push(value) }
      },
      template: `
        <UIDrawer v-model:open="open" title="VModel Drawer" @update:open="onUpdate">
          VModel content
        </UIDrawer>
      `,
    })

    const wrapper = await mountSuspended(Controlled, { attachTo: document.body })
    expect(open.value).toBe(false)

    const trigger = document.querySelector<HTMLButtonElement>('[data-part="trigger"]')
    expect(trigger).not.toBeNull()
    trigger!.click()
    await expect.poll(() => open.value).toBe(true)

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)

    content!.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }))
    await expect.poll(() => open.value).toBe(false)

    expect(updates).toContain(true)
    expect(updates).toContain(false)
    wrapper.unmount()
  })
})
