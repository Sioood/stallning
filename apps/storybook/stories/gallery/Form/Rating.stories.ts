import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import RatingGallery from './RatingGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/Rating',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(RatingGallery)
