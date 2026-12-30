import { createGalleryStory } from '~/utils/storybook'

import ComboboxDemo from '../../../../../apps/storybook/stories/gallery/Form/ComboboxGallery.vue'

import Component from './Combobox/index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/Combobox',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Multi-section Gallery showcase. */
export const Gallery = createGalleryStory(ComboboxDemo)
