import { expect, userEvent, waitFor, within } from 'storybook/test'

import DialogPage from './DialogPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: DialogPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Dialog patterns composed from the production UI component, with realistic workspace actions, semantic theme tokens, focus management, and responsive layouts.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'UI/Dialog/Dialog',
} satisfies Meta<typeof DialogPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    const editTrigger = canvas.getByRole('button', { name: 'Edit project' })

    await userEvent.click(editTrigger)

    const content = document.body.querySelector<HTMLElement>('[data-part="content"]')
    const backdrop = document.body.querySelector<HTMLElement>('[data-part="backdrop"]')
    if (!content || !backdrop) throw new Error('Dialog portal and modal backdrop should render')

    await expect(content.getAttribute('role')).toBe('dialog')
    await expect(content.getAttribute('aria-modal')).toBe('true')
    await expect(body.getByRole('button', { name: 'Close dialog' })).toBeTruthy()
    await expect(backdrop.className).toContain('motion-reduce:animate-none!')
    await expect(content.className).toContain('motion-reduce:animate-none!')
    await expect(content.className).toContain('motion-reduce:transition-none!')

    const titleId = content.getAttribute('aria-labelledby')
    const descriptionId = content.getAttribute('aria-describedby')
    await expect(titleId).not.toBeNull()
    await expect(descriptionId).not.toBeNull()
    await expect(document.getElementById(titleId ?? '')?.textContent).toContain(
      'Edit workspace settings',
    )
    await expect(document.getElementById(descriptionId ?? '')?.textContent).toContain(
      'Update the details',
    )

    body.getByRole('button', { name: 'Cancel' }).focus()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(document.body.querySelector('[data-part="content"]')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(editTrigger))
  },
}

export const FocusManagement: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Search projects' }))
    const searchInput = body.getByRole('textbox', { name: 'Project name' })
    await waitFor(() => expect(document.activeElement).toBe(searchInput))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(document.body.querySelector('[data-part="content"]')).toBeNull())

    await userEvent.click(canvas.getByRole('button', { name: 'Open focus example' }))
    await userEvent.click(body.getByRole('button', { name: 'Close dialog' }))
    const focusDestination = canvas.getByRole('button', { name: 'Focus destination' })
    await waitFor(() => expect(document.body.querySelector('[data-part="content"]')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(focusDestination))
  },
}
