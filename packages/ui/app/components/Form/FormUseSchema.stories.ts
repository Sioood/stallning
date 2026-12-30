import { createGalleryStory } from '~/utils/storybook'

import FormUseSchemaDemo from '../../../../../apps/storybook/stories/gallery/Form/FormUseSchemaGallery.vue'

import Component from './Field.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/FormUseSchema',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Multi-section Gallery showcase. */
export const Gallery = createGalleryStory(FormUseSchemaDemo)
