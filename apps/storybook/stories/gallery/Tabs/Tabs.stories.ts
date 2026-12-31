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

    const { documentElement } = gallery.ownerDocument
    await expect(documentElement.scrollWidth).toBeLessThanOrEqual(documentElement.clientWidth)

    const tabs = within(canvasElement).getAllByRole('tab')
    const tabLabels = tabs.map((tab) => tab.textContent?.trim())
    await expect(tabLabels).toEqual(expect.arrayContaining(['React', 'Solid', 'Svelte', 'Vue']))

    for (const tab of tabs) {
      await expect(tab.closest('[role="tablist"]')).not.toBeNull()
      await expect(tab.getAttribute('aria-selected')).toMatch(/^(true|false)$/u)
      const controls = tab.getAttribute('aria-controls')
      if (controls) {
        await expect(canvasElement.ownerDocument.getElementById(controls)).not.toBeNull()
      }
    }

    const danglingControls = [
      ...canvasElement.querySelectorAll<HTMLElement>('[aria-controls]'),
    ].filter(
      (element) =>
        element.ownerDocument.getElementById(element.getAttribute('aria-controls')!) === null,
    )
    await expect(danglingControls).toHaveLength(0)

    const navigationLinks = [
      ...canvasElement.querySelectorAll<HTMLAnchorElement>('a[data-part="trigger"]'),
    ]
    await expect(navigationLinks.length).toBeGreaterThan(0)
    for (const link of navigationLinks) {
      await expect(link.getAttribute('role')).toBeNull()
      await expect(link.getAttribute('aria-controls')).toBeNull()
    }
  },
}
