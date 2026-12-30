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
