import { createGalleryStory } from '../../../../packages/ui/app/utils/storybook'

import ToastGallery from './ToastGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Toast',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(ToastGallery)
