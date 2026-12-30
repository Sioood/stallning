import { expect, userEvent, within } from 'storybook/test'

import NavigationFeedbackPage from './NavigationFeedbackPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: NavigationFeedbackPage,
  parameters: {
    docs: {
      description: {
        component:
          'Responsive workspace page covering navigation, FAQ, document actions, settings, notifications, onboarding, tags, and a product tour.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Navigation feedback',
} satisfies Meta<typeof NavigationFeedbackPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const QuickSettingsDrawer: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Quick settings' }))
    await expect(body.getByRole('dialog', { name: 'Quick settings' })).toBeVisible()
    const compactSwitch = body.getByRole('checkbox', { name: 'Compact layout' })
    await expect(compactSwitch).not.toBeChecked()
    await userEvent.click(body.getByText('Compact layout'))
    await expect(compactSwitch).toBeChecked()
  },
}

export const NavigationAndFeedbackInteractions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await expect(canvas.getByRole('heading', { name: 'Navigation & feedback' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'How do I share a project?' })).toBeVisible()
    await expect(canvas.getByText('2 unread', { exact: true })).toBeVisible()
    await expect(canvas.getByRole('progressbar', { name: 'Onboarding progress' })).toHaveAttribute(
      'aria-valuenow',
      '33',
    )

    await userEvent.type(canvas.getByRole('textbox', { name: 'New tag' }), 'Roadmap')
    await userEvent.click(canvas.getByRole('button', { exact: true, name: 'Add' }))
    await expect(canvas.getByText('Roadmap', { exact: true })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Take the tour' }))
    await expect(body.getByText('Your workspace, at a glance')).toBeVisible()
  },
}
