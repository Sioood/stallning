import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import Button from '~ui/app/components/Button.vue'

describe('Button', () => {
  it('renders text prop when there is no slot', async () => {
    const wrapper = await mountSuspended(Button, {
      props: { text: 'Submit' },
    })

    expect(wrapper.text()).toContain('Submit')
  })
  it.each([
    {
      expected: [
        'border-primary-border',
        'hover:border-primary-border-hover',
        'active:border-primary-border-hover',
      ],
      intent: 'primary',
      unexpected: [
        'active:border-primary-border-subtle-active!',
        'border-neutral-border',
        'hover:border-primary-border!',
      ],
    },
    {
      expected: [
        'border-secondary-border',
        'hover:border-secondary-border-hover',
        'active:border-secondary-border-hover',
      ],
      intent: 'secondary',
      unexpected: [
        'border-secondary-border-subtle',
        'hover:border-secondary-border!',
        'hover:dark:border-primary-border!',
        'active:border-secondary-border-subtle-active!',
        'hover:active:dark:border-secondary-border-subtle-active!',
      ],
    },
  ] as const)(
    'uses the subtle boundary mapping for $intent while retaining focus and disabled classes',
    async ({ expected, intent, unexpected }) => {
      const wrapper = await mountSuspended(Button, {
        props: { intent, text: 'Action', variant: 'subtle' },
      })
      const classes = wrapper.get('button').classes()

      for (const className of expected) expect(classes).toContain(className)
      for (const className of unexpected) expect(classes).not.toContain(className)
      expect(classes).toContain('focus-visible:focus-ring')
      expect(classes).toContain('focus-visible:max-sm:outline-2!')
      expect(classes).toContain('focus-visible:max-sm:outline-solid!')
      expect(classes).toContain('focus-visible:max-sm:outline-primary-border-strong!')
      expect(classes).toContain('focus-visible:max-sm:outline-offset-2!')
      expect(classes).toContain('disabled:opacity-40')
    },
  )

  it.each([
    { props: { size: 'sm', text: 'Action', variant: 'default' } },
    { props: { size: 'md', text: 'Action', variant: 'subtle' } },
    { props: { size: 'lg', text: 'Action', variant: 'ghost' } },
    { props: { 'aria-label': 'Add', icon: 'tabler:plus', leading: true } },
  ] as const)('keeps the pressed scale utility for $props', async ({ props }) => {
    const wrapper = await mountSuspended(Button, { props })
    const classes = wrapper.get('button').classes()

    expect(classes).toContain('active:motion-safe:scale-97')
  })

  it('drops the pressed scale utility when disabled or in a non-default state', async () => {
    const wrapper = await mountSuspended(Button, { props: { text: 'Action' } })
    expect(wrapper.get('button').classes()).toContain('active:motion-safe:scale-97')

    await wrapper.setProps({ disabled: true })
    expect(wrapper.get('button').classes()).not.toContain('active:motion-safe:scale-97')

    const loading = await mountSuspended(Button, { props: { state: 'loading', text: 'Action' } })
    expect(loading.get('button').classes()).not.toContain('active:motion-safe:scale-97')
  })

  it('calls onClick when used as a button', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Button, {
      props: { onClick, text: 'Go' },
    })

    await wrapper.find('button').trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('enters loading then success and resets after autoResetDelay', async () => {
    const onClick = vi.fn(() => Promise.resolve())
    const onStateChange = vi.fn()
    const wrapper = await mountSuspended(Button, {
      props: {
        autoResetDelay: 15,
        handleLoadingState: true,
        onClick,
        onStateChange,
        text: 'Save',
      },
    })

    await wrapper.find('button').trigger('click')
    await flushPromises()
    expect(onStateChange).toHaveBeenCalledWith('loading')

    await flushPromises()
    expect(onClick).toHaveBeenCalled()
    expect(onStateChange).toHaveBeenCalledWith('success')

    await vi.waitFor(
      () => {
        expect(onStateChange).toHaveBeenCalledWith('default')
      },
      { timeout: 2000 },
    )
  })

  it('enters loading then error when onClick rejects and resets after autoResetDelay', async () => {
    const onClick = vi.fn(() => Promise.reject(new Error('fail')))
    const onStateChange = vi.fn()
    const wrapper = await mountSuspended(Button, {
      props: {
        autoResetDelay: 15,
        handleLoadingState: true,
        onClick,
        onStateChange,
        text: 'Save',
      },
    })

    await wrapper.find('button').trigger('click')
    await flushPromises()
    expect(onStateChange).toHaveBeenCalledWith('loading')

    await flushPromises()
    expect(onStateChange).toHaveBeenCalledWith('error')

    await vi.waitFor(
      () => {
        expect(onStateChange).toHaveBeenCalledWith('default')
      },
      { timeout: 2000 },
    )
  })

  it('exposes loading state to assistive technology while the action is pending', async () => {
    const { promise, resolve } = Promise.withResolvers<void>()
    const onClick = vi.fn(() => promise)
    const wrapper = await mountSuspended(Button, {
      props: { handleLoadingState: true, onClick, text: 'Save' },
    })
    const button = wrapper.get('button')

    await button.trigger('click')
    await flushPromises()

    expect(button.attributes('disabled')).toBeDefined()
    expect(button.attributes('aria-busy')).toBe('true')

    resolve()
    await flushPromises()

    expect(button.attributes('disabled')).toBeUndefined()
    expect(button.attributes('aria-busy')).toBeUndefined()
  })

  it('does not run async state machine when handleLoadingState is false', async () => {
    const onClick = vi.fn(() => Promise.resolve())
    const onStateChange = vi.fn()
    const wrapper = await mountSuspended(Button, {
      props: {
        handleLoadingState: false,
        onClick,
        onStateChange,
        text: 'Go',
      },
    })

    await wrapper.find('button').trigger('click')
    await flushPromises()
    expect(onClick).toHaveBeenCalled()
    expect(onStateChange).not.toHaveBeenCalled()
  })

  it('renders as a link when `to` is an external URL', async () => {
    const wrapper = await mountSuspended(Button, {
      props: {
        icon: 'tabler:external-link',
        text: 'Docs',
        to: 'https://example.com/docs',
      },
    })

    const anchor = wrapper.find('a')
    expect(anchor.exists()).toBe(true)
    expect(anchor.attributes('href')).toMatch(/example\.com/)
    expect(anchor.attributes('target')).toBe('_blank')
    expect(anchor.classes()).toContain('inline-flex')
    expect(anchor.classes()).toContain('items-center')
    expect(anchor.classes()).toContain('gap-2')
    expect(anchor.find('svg').exists()).toBe(true)
    expect(anchor.text()).toContain('Docs')
  })

  it.each(['/settings', 'https://example.com/docs'])(
    'disables and restores navigation to %s',
    async (to) => {
      const onClick = vi.fn()
      const wrapper = await mountSuspended(Button, {
        props: { disabled: true, onClick, text: 'Docs', to },
      })

      expect(wrapper.find('a').exists()).toBe(false)
      const button = wrapper.get('button')
      expect(button.attributes('disabled')).toBeDefined()
      await button.trigger('click')
      await button.trigger('keydown', { key: 'Enter' })
      await button.trigger('keydown', { key: ' ' })
      expect(onClick).not.toHaveBeenCalled()

      await wrapper.setProps({ disabled: false })
      expect(wrapper.find('button').exists()).toBe(false)
      expect(wrapper.get('a').attributes('href')).toBe(to)

      await wrapper.setProps({ disabled: true })
      expect(wrapper.get('button').attributes('disabled')).toBeDefined()
      expect(wrapper.find('a').exists()).toBe(false)
    },
  )

  it('preserves a consumer-supplied accessible name for an icon-only button', async () => {
    const wrapper = await mountSuspended(Button, {
      attrs: { 'aria-label': 'Create item' },
      props: { icon: 'tabler:plus', leading: true },
    })

    expect(wrapper.get('button').attributes('aria-label')).toBe('Create item')
  })

  it('lets consumer classes override button geometry', async () => {
    const wrapper = await mountSuspended(Button, {
      attrs: { class: 'rounded-lg min-h-16' },
      props: { text: 'Custom', ui: { root: 'gap-4' } },
    })

    const classes = wrapper.get('button').classes()
    expect(classes).toContain('rounded-lg')
    expect(classes).toContain('min-h-16')
    expect(classes).toContain('gap-4')
    expect(classes).not.toContain('rounded-[1px]')
    expect(classes).not.toContain('min-h-10')
    expect(classes).not.toContain('gap-2')
  })

  it('renders a trailing icon when trailing + trailingIcon are set', async () => {
    const wrapper = await mountSuspended(Button, {
      props: {
        text: 'Next',
        trailing: true,
        trailingIcon: 'tabler:arrow-right',
      },
    })

    expect(wrapper.find('button svg').exists()).toBe(true)
  })

  it('applies buttonIcon size classes for each size variant on the leading icon', async () => {
    const sizes = [
      { iconSizeClass: 'size-2.5', size: 'sm' as const },
      { iconSizeClass: 'size-3', size: 'md' as const },
      { iconSizeClass: 'size-4', size: 'lg' as const },
    ]

    for (const { size, iconSizeClass } of sizes) {
      const wrapper = await mountSuspended(Button, {
        props: {
          leadingIcon: 'tabler:arrow-right',
          size,
          text: 'Go',
        },
      })

      const icon = wrapper.findAll('*').find((w) => w.classes().includes(iconSizeClass))
      expect(icon, `leading icon for size ${size}`).toBeDefined()
      expect(icon!.classes()).toContain(iconSizeClass)
    }
  })

  it('renders button with leading and trailing icons', async () => {
    const wrapper = await mountSuspended(Button, {
      props: {
        leading: true,
        leadingIcon: 'tabler:plus',
        text: 'Action',
        trailing: true,
        trailingIcon: 'tabler:arrow-right',
      },
    })

    const icons = wrapper.findAll('svg')
    expect(icons.length).toBeGreaterThanOrEqual(2)
  })
})
