import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import CheckboxGroupGallery from './CheckboxGroupGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/CheckboxGroup',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(CheckboxGroupGallery)
