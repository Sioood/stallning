import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import AxisGallery from './AxisGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Chart/Axis',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(AxisGallery)
