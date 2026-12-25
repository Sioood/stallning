import { mountSuspended } from '@nuxt/test-utils/runtime'
import { config } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { computed } from 'vue'

import Badge from '../../app/components/Badge.vue'
import { intentVariants } from '../../app/utils/Components/Intent/variants'

describe('Badge', () => {
  beforeEach(() => {
    config.global.mocks = { $te: () => false, $t: (key: string) => key }
    vi.stubGlobal(
      'useComponentIcons',
      (getProps: () => { leadingIcon?: string; trailingIcon?: string }) => ({
        isLeading: computed(() => Boolean(getProps().leadingIcon)),
        isTrailing: computed(() => Boolean(getProps().trailingIcon)),
        leadingIconName: computed(() => getProps().leadingIcon),
        trailingIconName: computed(() => getProps().trailingIcon),
      }),
    )
  })

  afterEach(() => {
    config.global.mocks = {}
    vi.unstubAllGlobals()
  })
  it('renders the label', async () => {
    const wrapper = await mountSuspended(Badge, {
      props: { label: 'Badge' },
    })

    expect(wrapper.text()).toContain('Badge')
  })

  it('applies badgeIcon size classes for each size variant', async () => {
    const sizes = [
      { iconSizeClass: 'size-2.5', size: 'sm' as const },
      { iconSizeClass: 'size-3', size: 'md' as const },
      { iconSizeClass: 'size-4', size: 'lg' as const },
    ]

    for (const { size, iconSizeClass } of sizes) {
      const wrapper = await mountSuspended(Badge, {
        props: {
          label: 'X',
          leadingIcon: 'tabler:badge',
          size,
        },
      })

      const icon = wrapper.findAll('*').find((w) => w.classes().includes(iconSizeClass))
      expect(icon, `leading icon for size ${size}`).toBeDefined()
      expect(icon!.classes()).toContain(iconSizeClass)
    }
  })

  it('merges ui.icon onto the icon', async () => {
    const wrapper = await mountSuspended(Badge, {
      props: {
        label: 'Y',
        leadingIcon: 'tabler:badge',
        ui: { icon: 'custom-icon-class' },
      },
    })

    const icon = wrapper.find('.custom-icon-class')
    expect(icon.exists()).toBe(true)
    expect(icon.classes()).toContain('size-3')
  })

  it('uses distinct shared mappings for default and subtle semantic roles', async () => {
    expect(intentVariants.accent.badgeSurface).toBe('bg-accent-surface')
    expect(intentVariants.accent.badgeText).toBe('text-accent-text')
    expect(intentVariants.accent.badgeIcon).toBe('text-accent-icon')
    expect(intentVariants.accent.badgeSubtleFill).toBe('bg-accent-fill-subtle')
    expect(intentVariants.accent.badgeSubtleForeground).toBe('text-accent-on-fill-subtle')
    expect(intentVariants.accent.badgeSubtleBorder).toContain('border-accent-border-subtle')
  })

  it('aligns the sm size scale with Chip', async () => {
    const wrapper = await mountSuspended(Badge, { props: { label: 'Small', size: 'sm' } })
    expect(wrapper.find('div').classes()).toContain('min-h-[30px]')
    expect(wrapper.find('div').classes()).toContain('py-0.5')
  })

  it('uses fill-subtle tokens for the subtle variant', async () => {
    const wrapper = await mountSuspended(Badge, {
      props: {
        intent: 'accent',
        label: '+12 %',
        variant: 'subtle',
      },
    })

    const root = wrapper.find('div')
    expect(root.classes()).toContain('bg-accent-fill-subtle')
    expect(root.classes()).toContain('border-accent-border-subtle')
    expect(root.classes()).toContain('dark:border-accent-border')
    expect(root.classes()).not.toContain('border-none')

    const label = wrapper.find('span')
    expect(label.classes()).toContain('text-accent-on-fill-subtle')
  })
})
