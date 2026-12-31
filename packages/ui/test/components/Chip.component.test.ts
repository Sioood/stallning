import { mountSuspended } from '@nuxt/test-utils/runtime'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { computed } from 'vue'

import Chip from '../../app/components/Chip.vue'
import { intentVariants } from '../../app/utils/Components/Intent/variants'

describe('Chip', () => {
  beforeEach(() => {
    vi.stubGlobal('useComponentIcons', (getProps: () => { icon?: string }) => ({
      iconName: computed(() => getProps().icon),
    }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })
  it('renders the label', async () => {
    const wrapper = await mountSuspended(Chip, {
      props: { label: 'Filter' },
    })

    expect(wrapper.text()).toContain('Filter')
  })

  it('uses the shared filled intent foreground mapping and a 24px close hitbox', async () => {
    expect(intentVariants.accent.chipFill).toBe('bg-accent-fill')
    expect(intentVariants.accent.chipForeground).toBe('text-accent-on-fill')

    for (const size of ['sm', 'md', 'lg'] as const) {
      const wrapper = await mountSuspended(Chip, { props: { intent: 'accent', label: 'X', size } })
      const action = wrapper.find('button')
      expect(action.classes()).toContain('min-h-6')
      expect(action.classes()).toContain('min-w-6')
      expect(action.classes()).toContain('rounded-full')
    }
  })

  it('balances left padding with the visual right inset per action mode and size', async () => {
    const sizes = {
      lg: {
        spacing: ['gap-2', 'py-2', 'pr-2'],
        leftPadding: { button: 'pl-6', icon: 'pl-4', none: 'pl-2' },
      },
      md: {
        spacing: ['gap-1.5', 'py-1.5', 'pr-1.5'],
        leftPadding: { button: 'pl-6', icon: 'pl-3', none: 'pl-1.5' },
      },
      sm: {
        spacing: ['gap-1', 'py-1', 'pr-1'],
        leftPadding: { button: 'pl-5.5', icon: 'pl-2', none: 'pl-1' },
      },
    } as const

    for (const action of ['button', 'icon', 'none'] as const) {
      for (const [size, { leftPadding, spacing }] of Object.entries(sizes)) {
        const wrapper = await mountSuspended(Chip, {
          props: {
            actionIcon: action === 'none' ? (null as unknown as 'tabler:x') : undefined,
            label: 'X',
            onIconAction: action === 'button',
            size: size as keyof typeof sizes,
          },
        })

        const root = wrapper.find('div.group')
        expect(root.classes(), `action=${action} size=${size}`).toEqual(
          expect.arrayContaining([...spacing, leftPadding[action]]),
        )
      }
    }
  })

  it('applies chipIcon size classes for each size variant', async () => {
    const sizes = [
      { iconSizeClass: 'size-2.5', size: 'sm' as const },
      { iconSizeClass: 'size-3', size: 'md' as const },
      { iconSizeClass: 'size-4', size: 'lg' as const },
    ]

    for (const { size, iconSizeClass } of sizes) {
      const wrapper = await mountSuspended(Chip, {
        props: {
          icon: 'tabler:tag',
          label: 'X',
          size,
        },
      })

      const sizeIcons = wrapper
        .findAll('*')
        .filter((w) => w.classes().some((c) => c.startsWith('size-')))
      const [mainIcon] = sizeIcons
      expect(mainIcon, `main icon for size ${size}`).toBeDefined()
      expect(mainIcon!.classes()).toContain(iconSizeClass)
    }
  })

  it('merges ui.icon onto the main icon', async () => {
    const wrapper = await mountSuspended(Chip, {
      props: {
        icon: 'tabler:tag',
        label: 'Y',
        ui: { icon: 'custom-chip-icon' },
      },
    })

    const main = wrapper.find('.custom-chip-icon')
    expect(main.exists()).toBe(true)
    expect(main.classes().some((c) => c.startsWith('size-'))).toBe(true)
  })

  it('invokes onClick when the action icon is clicked and onIconAction is true', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Chip, {
      props: {
        label: 'Remove',
        onClick,
        onIconAction: true,
      },
    })

    const action = wrapper.find('button[aria-label="Action pour Remove"]')
    expect(action.exists()).toBe(true)
    await action.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('invokes onClick when the root is clicked and onIconAction is false', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Chip, {
      props: {
        label: 'Whole chip',
        onClick,
        onIconAction: false,
      },
    })

    await wrapper.find('div.group').trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('exposes keyboard activation for a clickable root chip', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Chip, {
      props: {
        label: 'Whole chip',
        onClick,
        onIconAction: false,
      },
    })

    const root = wrapper.find('[role="button"]')
    expect(root.attributes('tabindex')).toBe('0')
    await root.trigger('keydown', { key: 'Enter' })
    await root.trigger('keydown', { key: ' ' })
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('does not invoke onClick when disabled', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Chip, {
      props: {
        disabled: true,
        label: 'Off',
        onClick,
      },
    })

    const action = wrapper.find('button[aria-label="Action pour Off"]')
    expect(action.exists()).toBe(true)
    expect(action.attributes('disabled')).toBeDefined()
    await action.trigger('click')
    expect(onClick).not.toHaveBeenCalled()
  })
})
