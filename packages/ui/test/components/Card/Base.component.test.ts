import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { h } from 'vue'

import CardBase from '../../../app/components/Card/Base.vue'
import Card from '../../../app/components/Card/index.vue'

describe('Card/Base', () => {
  it('renders default slot content', async () => {
    const wrapper = await mountSuspended(CardBase, {
      slots: { default: 'Card inner' },
    })
    expect(wrapper.text()).toContain('Card inner')
  })

  it('shows focus context for a keyboard-focusable slotted action', async () => {
    const wrapper = await mountSuspended(CardBase, {
      slots: {
        default: () => h('button', { type: 'button' }, 'Open trace'),
      },
    })
    const root = wrapper.find('[data-slot="card"]')
    const action = wrapper.get('button')

    expect(root.classes()).not.toContain('overflow-hidden')
    expect(root.classes()).toContain('focus-within:focus-ring')
    expect(action.element.tabIndex).toBe(0)
  })
  it('keeps card semantics neutral with a uniform frame', async () => {
    const wrapper = await mountSuspended(CardBase)
    const root = wrapper.find('[data-slot="card"]')
    const body = wrapper.find('.card-body')
    expect(root.element.tagName).toBe('DIV')
    expect(root.attributes('role')).toBeUndefined()
    expect(root.attributes('tabindex')).toBeUndefined()
    expect(root.classes()).toContain('border')
    expect(body.classes()).not.toContain('border-l-2')
    expect(body.classes()).toContain('bg-primary-surface')
  })

  it('applies default neutral frame using the frame role', async () => {
    const wrapper = await mountSuspended(CardBase, {
      props: { intent: 'neutral', variant: 'default' },
    })
    expect(wrapper.find('[data-slot="card"]').classes()).toContain('border-neutral-border-frame')
    expect(wrapper.find('.card-body').classes()).toContain('border-neutral-border-frame')
  })

  it('applies subtle neutral frame and body classes', async () => {
    const wrapper = await mountSuspended(CardBase, {
      props: { intent: 'neutral', variant: 'subtle' },
    })
    expect(wrapper.find('[data-slot="card"]').classes()).not.toContain('border-dashed')
    expect(wrapper.find('[data-slot="card"]').classes()).toContain('border')
    expect(wrapper.find('[data-slot="card"]').classes()).toContain('border-neutral-border-subtle')
    expect(wrapper.find('.card-body').classes()).toContain('bg-neutral-surface-subtle')
    expect(wrapper.find('.card-body').classes()).not.toContain('border-l')
  })

  it.each(['default', 'subtle', 'strong', 'inverse'] as const)(
    'keeps rounded corners and a uniform frame for %s',
    async (variant) => {
      const wrapper = await mountSuspended(CardBase, {
        props: { variant },
        slots: {
          header: 'Panel metadata',
          default: 'Card body',
          footer: 'Card actions',
        },
      })
      const root = wrapper.find('[data-slot="card"]')
      const header = wrapper.find('.card-header')
      const body = wrapper.find('.card-body')
      const footer = wrapper.find('.card-footer')

      expect(root.classes()).toContain('rounded-xs')
      expect(root.classes()).not.toContain('overflow-hidden')
      expect(root.classes()).toContain(variant === 'strong' ? 'border-2' : 'border')
      expect(header.classes()).toContain('rounded-t-xs')
      expect(body.classes()).not.toContain('rounded-t-xs')
      expect(body.classes()).not.toContain('rounded-b-xs')
      expect(footer.classes()).toContain('rounded-b-xs')
      expect(
        body.classes().some((className) => /^border-(?:[trblxy]|[trblxy]-)/u.test(className)),
      ).toBe(false)
    },
  )

  it.each([
    { name: 'body only', slots: {}, top: true, bottom: true },
    { name: 'header and body', slots: { header: 'Metadata' }, top: false, bottom: true },
    { name: 'body and footer', slots: { footer: 'Actions' }, top: true, bottom: false },
  ])('rounds exposed body corners for $name', async ({ slots, top, bottom }) => {
    const wrapper = await mountSuspended(CardBase, { slots })
    const body = wrapper.find('.card-body')

    expect(body.classes().includes('rounded-t-xs')).toBe(top)
    expect(body.classes().includes('rounded-b-xs')).toBe(bottom)
  })

  it('applies size padding', async () => {
    const wrapper = await mountSuspended(CardBase, {
      props: { size: 'lg' },
    })
    expect(wrapper.find('.card-body').classes()).toContain('px-7')
    expect(wrapper.find('.card-body').classes()).toContain('py-6')
  })

  it('renders header and footer as separate framed regions', async () => {
    const wrapper = await mountSuspended(CardBase, {
      slots: {
        header: 'Panel metadata',
        default: 'Card inner',
        footer: 'Read only',
      },
    })
    expect(wrapper.find('.card-header').text()).toBe('Panel metadata')
    expect(wrapper.find('.card-footer').text()).toBe('Read only')
    expect(wrapper.find('.card-body').text()).toContain('Card inner')
  })

  it('merges custom class onto the body', async () => {
    const wrapper = await mountSuspended(CardBase, {
      attrs: { class: 'gap-8' },
    })
    expect(wrapper.find('.card-body').classes()).toContain('gap-8')
  })
})

describe('Card', () => {
  it('uses inverse text treatment for the inverse surface', async () => {
    vi.stubGlobal('useComponentIcons', () => ({
      isLeading: false,
      isTrailing: false,
      leadingIconName: '',
      trailingIconName: '',
    }))

    try {
      const wrapper = await mountSuspended(Card, {
        global: {
          mocks: {
            $t: (value: string) => value,
            $te: () => false,
          },
          stubs: {
            Icon: true,
            UIBadge: true,
            UICardBase: {
              template: '<div><slot /></div>',
            },
          },
        },
        props: {
          description: 'Inverse card description',
          variant: 'inverse',
        },
      })
      const description = wrapper.find('p')

      expect(description.classes()).toContain('text-neutral-text-inverse')
      expect(description.classes()).not.toContain('text-neutral-text-subtle')
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
