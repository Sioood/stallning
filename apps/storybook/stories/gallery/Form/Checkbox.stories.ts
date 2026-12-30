import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import CheckboxGallery from './CheckboxGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/Checkbox',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(CheckboxGallery)
