import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import InputGallery from './InputGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/Input',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(InputGallery)
