import { expect, userEvent, within } from 'storybook/test'

import LoginScenario from '../../../packages/ui/.playground/app/components/previews/modules/LoginScenario.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: LoginScenario,
  title: 'Bento/Login scenario',
} satisfies Meta<typeof LoginScenario>

export default meta
type Story = StoryObj<typeof meta>

export const KeyboardInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const password = canvas.getByDisplayValue('')
    const passwordToggle = canvas.getByRole('button', { name: 'Show password' })

    await expect(password).toHaveAttribute('type', 'password')
    passwordToggle.focus()
    await userEvent.keyboard(' ')
    await expect(password).toHaveAttribute('type', 'text')

    await userEvent.type(password, 'motdepassevalide')
    const submit = canvas.getByRole('button', { name: 'Se connecter' })
    submit.focus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('Session ouverte (mémorisée).')
  },
}
