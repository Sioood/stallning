import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import NumberInputGallery from './NumberInputGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/NumberInput',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(NumberInputGallery)
