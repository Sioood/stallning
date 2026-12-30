import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import FormUseSchemaGallery from './FormUseSchemaGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/FormUseSchema',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(FormUseSchemaGallery)
