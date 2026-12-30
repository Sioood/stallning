import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import DrawerGallery from './DrawerGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/Drawer/Drawer',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(DrawerGallery)
