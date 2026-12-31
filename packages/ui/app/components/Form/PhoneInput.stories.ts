import { expect, fn, userEvent, within } from 'storybook/test'

import UIFormPhoneInput from './PhoneInput.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const countryItems = [
  { label: '+46 Sweden', value: '+46' },
  { label: '+1 United States', value: '+1' },
  { label: '+44 United Kingdom', value: '+44' },
]

const meta = {
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  args: {
    items: countryItems,
    label: 'Phone number',
    modelValue: '+46 0701234567',
    'onUpdate:modelValue': fn(),
    placeholder: '0701234567',
  },
  component: UIFormPhoneInput,
  parameters: {
    docs: {
      description: {
        component: 'Phone input with a country calling code and the Form input size variants.',
      },
    },
  },
  tags: ['autodocs'],
  title: 'UI/Form/PhoneInput',
} satisfies Meta<typeof UIFormPhoneInput>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('textbox', { name: 'Phone number' })).toHaveValue('0701234567')
    await expect(canvas.getByRole('combobox', { name: 'Pays et indicatif' })).toBeVisible()
  },
}

/** Disabled, invalid, and empty country-list states. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('textbox', { name: /désactivé/ })).toBeDisabled()
    await expect(canvas.getByRole('textbox', { name: /invalide/ })).toBeVisible()
    await expect(canvas.getByText('Numéro de téléphone invalide')).toBeVisible()
    await expect(canvas.getByRole('textbox', { name: /liste vide/ })).toBeVisible()
  },
  render: () => ({
    components: { UIFormPhoneInput },
    setup: () => ({ countryItems }),
    template: `
      <div class="grid gap-6 p-4 sm:grid-cols-2">
        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">default</span>
          <UIFormPhoneInput
            :items="countryItems"
            label="Téléphone"
            model-value="+46 0701234567"
            placeholder="0701234567"
          />
        </div>

        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">disabled</span>
          <UIFormPhoneInput
            :disabled="true"
            :items="countryItems"
            label="Téléphone (désactivé)"
            model-value="+46 0701234567"
            placeholder="0701234567"
          />
        </div>

        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">invalid</span>
          <UIFormPhoneInput
            :invalid="true"
            :error="'Numéro de téléphone invalide'"
            :items="countryItems"
            label="Téléphone (invalide)"
            model-value="+46 0701234567"
            placeholder="0701234567"
          />
        </div>

        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">empty items</span>
          <UIFormPhoneInput
            :items="[]"
            label="Téléphone (liste vide)"
            model-value="+46 0701234567"
            placeholder="0701234567"
          />
        </div>
      </div>
    `,
  }),
}

function assertSize(paddingClass: string, assertCountryModel = false): NonNullable<Story['play']> {
  return async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox')
    const countryCode = canvas.getByRole('combobox')

    await expect(input).toHaveAttribute('type', 'tel')
    await expect(input).toHaveValue('0701234567')
    await expect(input.className).toContain(paddingClass)
    await expect(countryCode).toBeVisible()

    if (assertCountryModel) {
      if (countryCode.getAttribute('aria-expanded') !== 'true') {
        await userEvent.click(countryCode)
      }
      await userEvent.click(within(document.body).getByText('+1 United States'))

      await expect(countryCode).toHaveTextContent('+1 United States')
      await expect(input).toHaveValue('0701234567')
      await expect(args['onUpdate:modelValue']).toHaveBeenLastCalledWith('+1 0701234567')
    }

    input.focus()
    await expect(input).toHaveFocus()
  }
}

export const Small: Story = {
  args: { size: 'sm' },
  play: assertSize('py-0.5', true),
}

export const Medium: Story = {
  args: { size: 'md' },
  play: assertSize('py-1'),
}

export const Large: Story = {
  args: { size: 'lg' },
  play: assertSize('py-1.5'),
}
