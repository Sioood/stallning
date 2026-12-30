import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import BarGallery from './BarGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Filter/Bar',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(BarGallery)
