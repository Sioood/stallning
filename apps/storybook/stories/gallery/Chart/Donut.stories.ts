import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import DonutGallery from './DonutGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Chart/Donut',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(DonutGallery)
