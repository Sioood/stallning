import { createGalleryStory } from '../../../../packages/ui/app/utils/storybook'

import TooltipGallery from './TooltipGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Tooltip',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(TooltipGallery)
