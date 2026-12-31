import { expect, userEvent, waitFor } from 'storybook/test'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/FileUpload/FileUpload',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** The dropzone keyboard controls activate the hidden file input without opening a picker. */
export const KeyboardActivation: Story = {
  play: async ({ canvasElement }) => {
    const dropzone = canvasElement.querySelector<HTMLElement>(
      '[data-scope="file-upload"][data-part="dropzone"]',
    )
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="file"]')
    if (!dropzone || !input) throw new Error('FileUpload dropzone or input not found')

    let activations = 0
    input.addEventListener('click', (event) => {
      event.preventDefault()
      activations += 1
    })

    dropzone.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(activations).toBe(1))

    await userEvent.keyboard(' ')
    await waitFor(() => expect(activations).toBe(2))
  },
}

/** Error state surfaces the field error and keeps the dropzone name distinct from the field label. */
export const ErrorState: Story = {
  args: {
    error: 'Le fichier est trop volumineux',
    invalid: true,
    label: 'Upload files',
    maxFiles: 1,
  },
  play: async ({ canvasElement }) => {
    const dropzone = canvasElement.querySelector<HTMLElement>(
      '[data-scope="file-upload"][data-part="dropzone"]',
    )
    await expect(dropzone).not.toBeNull()
    const dropzoneName = dropzone?.getAttribute('aria-label')
    await expect(dropzoneName).toBeTruthy()
    await expect(dropzoneName).not.toBe('Upload files')
    await expect(canvasElement.textContent).toContain('Le fichier est trop volumineux')
  },
}

/** Disabled dropzones must not open the file input from keyboard activation. */
export const DisabledKeyboardActivation: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const dropzone = canvasElement.querySelector<HTMLElement>(
      '[data-scope="file-upload"][data-part="dropzone"]',
    )
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="file"]')
    if (!dropzone || !input) throw new Error('FileUpload dropzone or input not found')

    let activations = 0
    input.addEventListener('click', () => {
      activations += 1
    })

    dropzone.focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')

    expect(activations).toBe(0)
  },
}
