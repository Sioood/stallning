import { useDialog } from '@ark-ui/vue/dialog'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'

import UIDialog from '../../app/components/Dialog/index.vue'
import { MODAL_LAYER_Z_INDEX } from '../../app/utils/layer-z-index'

describe('UIDialog', () => {
  it('stacks backdrop and positioner above sticky page chrome', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      props: {
        description: 'Irreversible',
        hideTrigger: true,
        open: true,
        portalled: true,
        title: 'Confirm',
      },
      slots: {
        footer: '<button type="button">OK</button>',
      },
    })

    const backdrop = document.querySelector<HTMLElement>('[data-part="backdrop"]')
    const positioner = document.querySelector<HTMLElement>('[data-part="positioner"]')

    expect(backdrop).not.toBeNull()
    expect(positioner).not.toBeNull()
    // `z-modal` resolves from the `--z-index-modal` theme token; asserting the class
    // (not just the computed value) keeps the utility from being dropped in favour of
    // relying solely on the imperative `useLayerZIndexRef` fallback.
    expect(backdrop?.className).toContain('z-modal')
    expect(positioner?.className).toContain('z-modal')

    const backdropZ = Number.parseInt(getComputedStyle(backdrop!).zIndex, 10)
    const positionerZ = Number.parseInt(getComputedStyle(positioner!).zIndex, 10)

    expect(backdropZ).toBeGreaterThanOrEqual(MODAL_LAYER_Z_INDEX)
    expect(positionerZ).toBeGreaterThanOrEqual(MODAL_LAYER_Z_INDEX)
    expect(backdropZ).toBeGreaterThan(40)
    wrapper.unmount()
  })

  it('closes on Escape and restores focus to its trigger', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      attachTo: document.body,
      props: {
        description: 'Irreversible',
        title: 'Confirm',
      },
    })

    const trigger = document.querySelector<HTMLButtonElement>('button')
    expect(trigger).not.toBeNull()
    trigger?.focus()
    await trigger?.click()

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)

    content?.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }))

    await expect.poll(() => document.querySelector('[data-part="content"]')).toBeNull()
    await expect.poll(() => document.activeElement).toBe(trigger)

    wrapper.unmount()
  })

  it('restores focus to finalFocusEl after the dialog content unmounts', async () => {
    const Wrapper = defineComponent({
      setup() {
        const destination = ref<HTMLButtonElement | null>(null)
        return () =>
          h('div', [
            h(
              UIDialog,
              {
                description: 'Focus target lives outside the dialog.',
                finalFocusEl: () => destination.value,
                title: 'Confirm close',
              },
              { default: () => h('p', 'Body') },
            ),
            h(
              'button',
              {
                ref: (el) => {
                  destination.value = el instanceof HTMLButtonElement ? el : null
                },
                type: 'button',
              },
              'Focus destination',
            ),
          ])
      },
    })

    const wrapper = await mountSuspended(Wrapper, { attachTo: document.body })
    const trigger = document.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')
    expect(trigger).not.toBeNull()
    trigger?.focus()
    await trigger?.click()

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)

    const closeButton = document.querySelector<HTMLButtonElement>('button[aria-label="Fermer"]')
    expect(closeButton).not.toBeNull()
    await closeButton?.click()

    const destination = [...document.querySelectorAll<HTMLButtonElement>('button')].find(
      (button) => button.textContent === 'Focus destination',
    )
    await expect.poll(() => document.querySelector('[data-part="content"]')).toBeNull()
    await expect.poll(() => document.activeElement).toBe(destination)

    wrapper.unmount()
  })

  it('renders a portalled modal with an accessible title and description', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      props: {
        description: 'Changes apply to the whole workspace.',
        hideTrigger: true,
        open: true,
        title: 'Edit workspace',
      },
    })

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    const positioner = document.querySelector<HTMLElement>('[data-part="positioner"]')
    const backdrop = document.querySelector<HTMLElement>('[data-part="backdrop"]')

    expect(document.body.contains(content)).toBe(true)
    expect(positioner?.parentElement).toBe(document.body)
    expect(backdrop).not.toBeNull()
    expect(content?.getAttribute('role')).toBe('dialog')
    expect(content?.getAttribute('aria-modal')).toBe('true')
    expect(content?.getAttribute('aria-labelledby')).not.toBeNull()
    expect(content?.getAttribute('aria-label')).toBeNull()
    expect(backdrop?.className).toContain('motion-reduce:animate-none!')
    expect(content?.className).toContain('motion-reduce:animate-none!')
    expect(content?.className).toContain('motion-reduce:transition-none!')

    const titleId = content?.getAttribute('aria-labelledby')
    const descriptionId = content?.getAttribute('aria-describedby')

    expect(titleId).not.toBeNull()
    expect(descriptionId).not.toBeNull()
    expect(document.getElementById(titleId ?? '')?.textContent).toContain('Edit workspace')
    expect(document.getElementById(descriptionId ?? '')?.textContent).toContain(
      'Changes apply to the whole workspace.',
    )

    const closeButton = document.querySelector<HTMLButtonElement>('button[aria-label="Fermer"]')
    expect(closeButton?.getAttribute('aria-label')).toBe('Fermer')
    expect(closeButton?.className).toContain('size-7')
    expect(closeButton?.className).toContain('!min-h-7')
    expect(closeButton?.className).toContain('p-0')

    wrapper.unmount()
  })

  it('falls back to a localized accessible name when no title is rendered', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      props: {
        description: 'No title dialog.',
        hideTrigger: true,
        open: true,
      },
    })

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content?.getAttribute('aria-label')).toBe('Boîte de dialogue')
    await expect.poll(() => content?.getAttribute('aria-labelledby')).toBeNull()

    wrapper.unmount()
  })

  it('prefers a consumer aria-label for untitled dialogs', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      props: {
        'aria-label': 'Quick note',
        hideTrigger: true,
        open: true,
      },
    })

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content?.getAttribute('aria-label')).toBe('Quick note')
    await expect.poll(() => content?.getAttribute('aria-labelledby')).toBeNull()

    wrapper.unmount()
  })

  it('falls back to a localized accessible name for untitled provider dialogs', async () => {
    const Wrapper = defineComponent({
      setup() {
        const dialog = useDialog({ defaultOpen: true })
        return () =>
          h(UIDialog, { hideTrigger: true, value: dialog.value }, { default: () => h('p', 'Body') })
      },
    })

    const wrapper = await mountSuspended(Wrapper, { attachTo: document.body })
    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    await expect.poll(() => content?.getAttribute('aria-labelledby')).toBeNull()
    expect(content?.getAttribute('aria-label')).toBe('Boîte de dialogue')

    wrapper.unmount()
  })

  it('traps Tab and Shift+Tab inside the dialog by default', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      attachTo: document.body,
      props: {
        description: 'Irreversible',
        title: 'Confirm',
      },
    })

    const trigger = document.querySelector<HTMLButtonElement>('button')
    expect(trigger).not.toBeNull()
    trigger?.focus()
    await trigger?.click()

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)

    const closeButton = content?.querySelector<HTMLElement>('[data-part="close-trigger"]')
    expect(closeButton).not.toBeNull()

    closeButton?.focus()
    const backward = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'Tab',
      shiftKey: true,
    })
    closeButton?.dispatchEvent(backward)
    await nextTick()
    expect(backward.defaultPrevented).toBe(true)
    expect(content?.contains(document.activeElement)).toBe(true)

    const forward = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'Tab',
    })
    document.activeElement?.dispatchEvent(forward)
    await nextTick()
    expect(forward.defaultPrevented).toBe(true)
    expect(content?.contains(document.activeElement)).toBe(true)

    wrapper.unmount()
  })

  it('does not trap focus inside a non-modal dialog', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      attachTo: document.body,
      props: {
        description: 'Non-modal',
        modal: false,
        title: 'Quick note',
      },
    })
    const outside = document.createElement('button')
    outside.type = 'button'
    document.body.append(outside)

    const trigger = document.querySelector<HTMLButtonElement>('button')
    trigger?.focus()
    await trigger?.click()

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    expect(content?.getAttribute('aria-modal')).toBe('false')
    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)

    const event = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'Tab',
    })
    document.activeElement?.dispatchEvent(event)
    await nextTick()
    expect(event.defaultPrevented).toBe(false)
    expect(content?.contains(document.activeElement)).toBe(true)

    outside.focus()
    await nextTick()
    expect(document.activeElement).toBe(outside)

    outside.remove()
    wrapper.unmount()
  })

  it('makes the inside-scroll body keyboard focusable while keeping the modal trap', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      attachTo: document.body,
      props: {
        description: 'Long content',
        scrollBehavior: 'inside',
        title: 'Project activity',
      },
      slots: {
        default: '<ol><li>Item</li></ol>',
      },
    })

    const trigger = document.querySelector<HTMLButtonElement>('button')
    trigger?.focus()
    await trigger?.click()

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)
    const body = content?.querySelector<HTMLElement>(':scope > div.overflow-y-auto')
    expect(body?.getAttribute('tabindex')).toBe('0')
    body?.focus()
    expect(document.activeElement).toBe(body)

    const event = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'Tab',
    })
    document.activeElement?.dispatchEvent(event)
    await nextTick()
    expect(event.defaultPrevented).toBe(true)
    expect(content?.contains(document.activeElement)).toBe(true)

    wrapper.unmount()
  })

  it('drops aria-controls on closed triggers and resolves it while open', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      attachTo: document.body,
      props: {
        description: 'Irreversible',
        title: 'Confirm',
      },
    })

    const trigger = document.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')
    expect(trigger).not.toBeNull()
    expect(trigger?.getAttribute('aria-controls')).toBeNull()

    trigger?.focus()
    await trigger?.click()
    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    expect(trigger?.getAttribute('aria-controls')).toBe(content?.id)

    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)
    content?.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }))
    await expect.poll(() => document.querySelector('[data-part="content"]')).toBeNull()
    expect(trigger?.getAttribute('aria-controls')).toBeNull()

    wrapper.unmount()
  })

  it('respects trapFocus: false so focus can leave the dialog', async () => {
    const wrapper = await mountSuspended(UIDialog, {
      attachTo: document.body,
      props: {
        description: 'Irreversible',
        title: 'Confirm',
        trapFocus: false,
      },
    })
    const outside = document.createElement('button')
    outside.type = 'button'
    document.body.append(outside)

    const trigger = document.querySelector<HTMLButtonElement>('button')
    trigger?.focus()
    await trigger?.click()

    const content = document.querySelector<HTMLElement>('[data-part="content"]')
    expect(content).not.toBeNull()
    await expect.poll(() => content?.contains(document.activeElement)).toBe(true)

    outside.focus()
    await nextTick()
    expect(document.activeElement).toBe(outside)

    outside.remove()
    wrapper.unmount()
  })
})
