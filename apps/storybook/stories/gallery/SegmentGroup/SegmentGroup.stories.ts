import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import SegmentGroupGallery from './SegmentGroupGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/SegmentGroup/SegmentGroup',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(SegmentGroupGallery)
