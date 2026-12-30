import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import StepsGallery from './StepsGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Steps/Steps',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(StepsGallery)
