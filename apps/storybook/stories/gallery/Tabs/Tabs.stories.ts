import { expect, within } from 'storybook/test'

import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import TabsGallery from './TabsGallery.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'UI/Tabs/Tabs',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery: StoryObj<typeof meta> = {
  ...createGalleryStory(TabsGallery),
  play: async ({ canvasElement }) => {
    const gallery = canvasElement.querySelector<HTMLElement>('.tabs-gallery')
    if (!gallery) throw new Error('Tabs Gallery container not found')

    const originalWidth = gallery.style.width
    gallery.style.width = '320px'

    try {
      await expect(gallery.scrollWidth).toBeGreaterThan(gallery.clientWidth)
      await expect(gallery.ownerDocument.documentElement.scrollWidth).toBeLessThanOrEqual(
        gallery.ownerDocument.documentElement.clientWidth,
      )
      const tabLabels = within(canvasElement)
        .getAllByRole('tab')
        .map((tab) => tab.textContent?.trim())
      await expect(tabLabels).toEqual(expect.arrayContaining(['React', 'Solid', 'Svelte', 'Vue']))
    } finally {
      gallery.style.width = originalWidth
    }
  },
}
