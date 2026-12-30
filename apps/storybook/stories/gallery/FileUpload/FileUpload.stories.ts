import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import FileUploadGallery from './FileUploadGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/FileUpload/FileUpload',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(FileUploadGallery)
