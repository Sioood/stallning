import { createGalleryStory } from '~/utils/storybook'

import CarouselDemo from '../../../../../apps/storybook/stories/gallery/Carousel/CarouselGallery.vue'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    items: [
      { alt: 'Nature landscape', src: 'https://picsum.photos/seed/carousel-1/800/480' },
      { alt: 'City skyline', src: 'https://picsum.photos/seed/carousel-2/800/480' },
      { alt: 'Mountain view', src: 'https://picsum.photos/seed/carousel-3/800/480' },
    ],
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Carousel/Carousel',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Autoplay, looping, and progress controls. */
export const Autoplay: Story = {
  args: {
    autoplay: { delay: 3000 },
    loop: true,
    pauseOnHover: true,
    showProgress: true,
  },
}

/** Thumbnail navigation for image collections. */
export const Thumbnails: Story = {
  args: {
    indicatorVariant: 'thumbnail',
  },
}

/** Text slides with vertical navigation. */
export const Vertical: Story = {
  args: {
    items: ['Top', 'Middle', 'Bottom'],
    orientation: 'vertical',
  },
}

/** Multi-section showcase of supported composition and states. */
export const Gallery = createGalleryStory(CarouselDemo)
