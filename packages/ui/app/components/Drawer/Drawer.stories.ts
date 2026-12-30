import { createGalleryStory } from '~/utils/storybook'

import DrawerDemo from '../../../../../apps/storybook/stories/gallery/Drawer/DrawerGallery.vue'
import Button from '../Button.vue'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    description: 'A panel that slides in from the edge.',
    intent: 'primary',
    title: 'Drawer Title',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Drawer/Drawer',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {
  render: (args) => ({
    components: { UIButton: Button, UIComponent: Component },
    setup: () => ({ args }),
    template: `
      <UIComponent v-bind="args">
        <template #trigger>
          <UIButton type="button" variant="subtle" :intent="args.intent ?? 'primary'">
            Open drawer
          </UIButton>
        </template>
        <p class="txt-base text-neutral-text">
          Drawer body content. Use Controls to change title, intent, and size.
        </p>
      </UIComponent>
    `,
  }),
}

/** Multi-section showcase (Storybook gallery fixture). */
export const Gallery = createGalleryStory(DrawerDemo)
