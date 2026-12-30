import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import TextareaGallery from './TextareaGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/Textarea',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(TextareaGallery)
