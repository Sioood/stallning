import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import CarouselGallery from './CarouselGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Carousel/Carousel',
} satisfies Meta

export default meta

/** Multi-section showcase of supported composition and states. */
export const Gallery = createGalleryStory(CarouselGallery)
