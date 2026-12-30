import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import TableGallery from './TableGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Table/Table',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(TableGallery)
