import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import LegendGallery from './LegendGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Chart/Legend',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(LegendGallery)
