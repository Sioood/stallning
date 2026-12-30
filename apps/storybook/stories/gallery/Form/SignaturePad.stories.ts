import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import SignaturePadGallery from './SignaturePadGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/SignaturePad',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(SignaturePadGallery)
