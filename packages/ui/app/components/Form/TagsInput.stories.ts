import { expect, within } from 'storybook/test'

import { createGalleryStory } from '~/utils/storybook'

import TagsInputDemo from '../../../../../apps/storybook/stories/gallery/Form/TagsInputGallery.vue'

import Component from './TagsInput/index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/TagsInput',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Multi-section Gallery showcase. */
export const Gallery: Story = {
  ...createGalleryStory(TagsInputDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('Compound mode…')

    await expect(input).toBeVisible()
  },
}
