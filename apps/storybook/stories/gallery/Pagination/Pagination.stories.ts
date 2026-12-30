import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import PaginationGallery from './PaginationGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Pagination/Pagination',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(PaginationGallery)
