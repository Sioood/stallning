import { expect, waitFor } from 'storybook/test'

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
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const dots = await waitFor(() => {
      const els = canvasElement.querySelectorAll<HTMLElement>(
        '[data-scope="carousel"][data-part="indicator"]',
      )
      if (els.length === 0) throw new Error('Carousel indicators not found')
      return Array.from(els)
    })

    for (const dot of dots) {
      const rect = dot.getBoundingClientRect()
      await expect(rect.width).toBeGreaterThanOrEqual(24)
      await expect(rect.height).toBeGreaterThanOrEqual(24)
    }
  },
}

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
