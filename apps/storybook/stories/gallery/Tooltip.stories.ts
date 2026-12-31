import { expect } from 'storybook/test'

import { createGalleryStory } from '../../../../packages/ui/app/utils/storybook'

import TooltipGallery from './TooltipGallery.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'UI/Tooltip',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery: StoryObj<typeof meta> = {
  ...createGalleryStory(TooltipGallery),
  play: async ({ canvasElement }) => {
    const triggers = [...canvasElement.querySelectorAll<HTMLElement>('[data-part="trigger"]')]
    await expect(triggers.length).toBeGreaterThan(0)

    for (const trigger of triggers) {
      await expect(trigger.querySelector('button')).toBeNull()
      const name = trigger.getAttribute('aria-label') ?? trigger.textContent?.trim() ?? ''
      await expect(name.length).toBeGreaterThan(0)
    }
  },
}
