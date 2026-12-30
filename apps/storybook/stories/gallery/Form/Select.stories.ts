import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import SelectGallery from './SelectGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/Select',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(SelectGallery)
