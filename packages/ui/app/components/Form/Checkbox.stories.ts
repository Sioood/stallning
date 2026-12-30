import { expect, userEvent, within } from 'storybook/test'
import { h } from 'vue'

import { createGalleryStory } from '~/utils/storybook'

import CheckboxDemo from '../../../../../apps/storybook/stories/gallery/Form/CheckboxGallery.vue'

import Component from './Checkbox.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/Checkbox',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Multi-section Gallery showcase. */
export const Gallery = createGalleryStory(CheckboxDemo)
/**
 * Space toggles an enabled checkbox; a disabled checkbox ignores pointer activation.
 *
 * Uses UIFormCheckbox for both controls so the interaction goes through the Ark checkbox primitive.
 */
export const KeyboardInteraction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const enabled = canvas.getByRole('checkbox', { name: 'Enabled' })
    const disabled = canvas.getByRole('checkbox', { name: 'Disabled' })

    enabled.focus()
    await expect(enabled).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(enabled).toBeChecked()

    await expect(disabled).toBeDisabled()
    await userEvent.click(disabled, { pointerEventsCheck: 0 })
    await expect(disabled).not.toBeChecked()
  },
  render: () => ({
    setup: () => () =>
      h('div', [
        h(Component, { label: 'Enabled' }),
        h(Component, { disabled: true, label: 'Disabled' }),
      ]),
  }),
}
