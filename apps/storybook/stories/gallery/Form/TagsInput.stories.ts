import { expect, within } from 'storybook/test'

import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import TagsInputGallery from './TagsInputGallery.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  title: 'UI/Form/TagsInput',
} satisfies Meta

export default meta

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery: StoryObj<typeof meta> = {
  ...createGalleryStory(TagsInputGallery),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('Compound mode…')

    await expect(input).toBeVisible()
  },
}
