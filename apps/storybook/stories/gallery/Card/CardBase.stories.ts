import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import CardBaseGallery from './CardBaseGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Card/CardBase',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(CardBaseGallery)
