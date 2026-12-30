import { expect, within } from 'storybook/test'

import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import ToggleGallery from './ToggleGallery.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'UI/Toggle/Toggle',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery: StoryObj<typeof meta> = {
  ...createGalleryStory(ToggleGallery),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const names = [
      'Neutral notifications',
      'Primary notifications',
      'Secondary notifications',
      'Accent notifications',
      'Small star',
      'Medium star',
      'Large star',
      'Toggle visibility',
      'Locked state',
      'Toggle microphone',
      'Bold',
      'Italic',
      'Underline',
    ]

    for (const name of names) {
      await expect(canvas.getByRole('button', { name })).toBeInTheDocument()
    }
  },
}
