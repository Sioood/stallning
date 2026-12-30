import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import DatePickerGallery from './DatePickerGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/DatePicker',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(DatePickerGallery)
