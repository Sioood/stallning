import { createGalleryStory } from '~/utils/storybook'

import SignaturePadDemo from '../../../../../apps/storybook/stories/gallery/Form/SignaturePadGallery.vue'

import Component from './SignaturePad.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/SignaturePad',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Multi-section Gallery showcase. */
export const Gallery = createGalleryStory(SignaturePadDemo)
