import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import Input from '~ui/app/components/Form/Input.vue'

describe('UIFormInput', () => {
  it('renders a text input with label and placeholder', async () => {
    const wrapper = await mountSuspended(Input, {
      props: {
        label: 'Name',
        name: 'name',
        placeholder: 'Jane',
      },
    })

    const input = wrapper.find('input')
    expect(input.exists()).toBe(true)
    expect(input.attributes('placeholder')).toBe('Jane')
    expect(wrapper.text()).toContain('Name')
  })

  it('associates the label with the input via for/id', async () => {
    const wrapper = await mountSuspended(Input, {
      props: {
        id: 'contact-email',
        label: 'Email',
        name: 'email',
      },
    })

    const label = wrapper.find('label')
    const input = wrapper.find('input')
    expect(label.exists()).toBe(true)
    expect(label.attributes('for')).toBe('contact-email')
    expect(input.attributes('id')).toBe('contact-email')
  })

  it('associates the label without an explicit id', async () => {
    const wrapper = await mountSuspended(Input, {
      props: {
        label: 'Name',
        name: 'name',
      },
    })

    const label = wrapper.find('label')
    const input = wrapper.find('input')
    const inputId = input.attributes('id')
    expect(inputId).toBeTruthy()
    expect(label.attributes('for')).toBe(inputId)
  })

  it('forwards ids and wires helper text and error through aria-describedby', async () => {
    const wrapper = await mountSuspended(Input, {
      attachTo: document.body,
      props: {
        error: 'Required',
        helperText: 'Use your work email',
        id: 'contact-email',
        ids: { helperText: 'email-help', label: 'email-label' },
        invalid: true,
        label: 'Email',
      },
    })
    await wrapper.vm.$nextTick()
    await wrapper.vm.$nextTick()

    const input = wrapper.find('input')
    expect(wrapper.find('label').attributes('id')).toBe('email-label')
    expect(wrapper.find('#email-help').exists()).toBe(true)
    const describedBy = input.attributes('aria-describedby') ?? ''
    expect(describedBy).toContain('email-help')
    expect(describedBy).toContain('field::contact-email::error-text')
  })

  it('toggles password field visibility', async () => {
    const wrapper = await mountSuspended(Input, {
      props: {
        label: 'Password',
        name: 'password',
        type: 'password',
      },
    })

    expect(wrapper.find('input').attributes('type')).toBe('password')

    const toggle = wrapper.find('button[aria-label="Afficher le mot de passe"]')
    expect(toggle.exists()).toBe(true)
    await toggle.trigger('click')

    expect(wrapper.find('input').attributes('type')).toBe('text')
  })

  it('shows clear button with fr-FR label and restores input focus after clearing', async () => {
    const wrapper = await mountSuspended(Input, {
      attachTo: document.body,
      props: {
        clearable: true,
        label: 'Search',
        modelValue: 'test value',
        name: 'search',
      },
    })

    const input = wrapper.find('input')
    const clearButton = wrapper.find('button[aria-label="Effacer la saisie"]')
    expect(clearButton.exists()).toBe(true)
    await clearButton.trigger('click')
    await flushPromises()
    expect(input.element.value).toBe('')
    expect(wrapper.emitted('update:modelValue')).toEqual([['']])
    expect(document.activeElement).toBe(input.element)
  })

  it('hides clear button when clearable is true but value is empty', async () => {
    const wrapper = await mountSuspended(Input, {
      props: {
        clearable: true,
        label: 'Search',
        modelValue: '',
        name: 'search',
      },
    })

    const buttons = wrapper.findAll('button')
    const iconButtons = buttons.filter((b) => b.find('svg').exists())
    expect(iconButtons.length).toBe(0)
  })

  it('renders inner trailing slot content', async () => {
    const wrapper = await mountSuspended(Input, {
      slots: {
        'inner-trailing': '<span>kg</span>',
      },
    })

    expect(wrapper.text()).toContain('kg')
  })

  it('renders clearable input with disabled state', async () => {
    const wrapper = await mountSuspended(Input, {
      props: {
        clearable: true,
        disabled: true,
        label: 'Search',
        modelValue: 'test',
        name: 'search',
        type: 'password',
      },
    })

    const input = wrapper.find('input')
    expect(input.attributes('disabled')).toBeDefined()
    expect(
      wrapper.find('button[aria-label="Effacer la saisie"]').attributes('disabled'),
    ).toBeDefined()
    expect(
      wrapper.find('button[aria-label="Afficher le mot de passe"]').attributes('disabled'),
    ).toBeDefined()
  })

  it('renders clearable input with readOnly state', async () => {
    const wrapper = await mountSuspended(Input, {
      props: {
        clearable: true,
        label: 'Search',
        modelValue: 'test',
        name: 'search',
        readOnly: true,
        type: 'password',
      },
    })

    const input = wrapper.find('input')
    expect(input.attributes('readonly')).toBeDefined()
    expect(
      wrapper.find('button[aria-label="Effacer la saisie"]').attributes('disabled'),
    ).toBeDefined()
    expect(
      wrapper.find('button[aria-label="Afficher le mot de passe"]').attributes('disabled'),
    ).toBeDefined()
  })
})
