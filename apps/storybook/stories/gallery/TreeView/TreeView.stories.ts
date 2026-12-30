import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import TreeViewGallery from './TreeViewGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/TreeView/TreeView',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(TreeViewGallery)
