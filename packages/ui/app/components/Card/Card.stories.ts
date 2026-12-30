import { createGalleryStory } from '~/utils/storybook'

import CardDemo from '../../../../../apps/storybook/stories/gallery/Card/CardGallery.vue'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    description: 'Card description for the playground.',
    subtitle: 'vol. 01 / phase 1',
    tag: 'on track',
    title: 'Card Title',
  },
  component: Component,
  parameters: {
    docs: {
      description: {
        component:
          'Editorial signal panels use explicit metadata, strong content hierarchy, and distinct frame weights.',
      },
    },
    layout: 'padded',
  },
  tags: ['autodocs'],
  title: 'UI/Card/Card',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(CardDemo)
