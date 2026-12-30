import { createGalleryStory } from '~/utils/storybook'

import NumberInputDemo from '../../../../../apps/storybook/stories/gallery/Form/NumberInputGallery.vue'

import Component from './NumberInput.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/NumberInput',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Multi-section Gallery showcase. */
export const Gallery = createGalleryStory(NumberInputDemo)
