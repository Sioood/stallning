import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import FormGallery from './FormGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/Form',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(FormGallery)
