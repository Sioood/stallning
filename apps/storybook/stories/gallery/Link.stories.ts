import { createGalleryStory } from '../../../../packages/ui/app/utils/storybook'

import LinkGallery from './LinkGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Link',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(LinkGallery)
