import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import StackedBarGallery from './StackedBarGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Chart/StackedBar',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(StackedBarGallery)
