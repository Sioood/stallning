import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import PinInputGallery from './PinInputGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/PinInput',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(PinInputGallery)
