import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import TourGallery from './TourGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Tour/Tour',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(TourGallery)
