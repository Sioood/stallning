import { createGalleryStory } from '../../../../packages/ui/app/utils/storybook'

import PopoverGallery from './PopoverGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Popover',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(PopoverGallery)
