import { expect } from 'storybook/test'

import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import ToggleGroupGallery from './ToggleGroupGallery.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'UI/Toggle/ToggleGroup',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery: StoryObj<typeof meta> = {
  ...createGalleryStory(ToggleGroupGallery),
  play: async ({ canvasElement }) => {
    const gallery = canvasElement.firstElementChild as HTMLElement

    await expect(gallery.scrollWidth).toBeLessThanOrEqual(gallery.clientWidth)
  },
}
