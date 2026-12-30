import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import ProgressGallery from './ProgressGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Progress/Progress',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(ProgressGallery)
