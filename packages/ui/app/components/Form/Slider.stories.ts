import { createGalleryStory } from '~/utils/storybook'

import SliderDemo from '../../../../../apps/storybook/stories/gallery/Form/SliderGallery.vue'

import Component from './Slider/index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    defaultValue: [40],
    label: 'Volume',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/Slider',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Multi-section Gallery showcase. */
export const Gallery = createGalleryStory(SliderDemo)
