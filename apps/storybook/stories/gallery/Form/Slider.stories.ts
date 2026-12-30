import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import SliderGallery from './SliderGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/Slider',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(SliderGallery)
