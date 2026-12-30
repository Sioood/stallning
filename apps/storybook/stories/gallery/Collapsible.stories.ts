import { createGalleryStory } from '../../../../packages/ui/app/utils/storybook'

import CollapsibleGallery from './CollapsibleGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Collapsible',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(CollapsibleGallery)
