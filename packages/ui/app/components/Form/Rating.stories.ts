import { expect, userEvent, within } from 'storybook/test'

import { createGalleryStory } from '~/utils/storybook'

import RatingDemo from '../../../../../apps/storybook/stories/gallery/Form/RatingGallery.vue'

import Component from './Rating/index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/Rating',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/**
 * ArrowRight advances the selected rating through the UIFormRating primitive.
 */
export const KeyboardArrowRightChangesRating: Story = {
  args: { defaultValue: 3, label: 'Keyboard rating' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const threeStars = canvas.getByRole('radio', { name: '3 stars' })
    const fourStars = canvas.getByRole('radio', { name: '4 stars' })

    await expect(threeStars).toBeChecked()
    threeStars.focus()
    await expect(threeStars).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')

    await expect(fourStars).toBeChecked()
    await expect(threeStars).not.toBeChecked()
  },
}

/** Multi-section Gallery showcase. */
export const Gallery = createGalleryStory(RatingDemo)
