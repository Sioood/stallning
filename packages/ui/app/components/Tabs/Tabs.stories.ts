import { expect, userEvent, within } from 'storybook/test'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    defaultValue: 'react',
    intent: 'primary',
    options: [
      { icon: 'tabler:brand-react', label: 'React', value: 'react' },
      { label: 'Solid', value: 'solid' },
      { icon: 'tabler:brand-vue', label: 'Vue', value: 'vue' },
    ],
    size: 'md',
    variant: 'line',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Tabs/Tabs',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — use Controls to tweak props. */
export const Playground: Story = {}

/** Interaction test: clicking a tab selects it and deselects the previous one. */
export const SelectsOnClick: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const react = canvas.getByRole('tab', { name: /react/i })
    const vue = canvas.getByRole('tab', { name: /vue/i })

    await expect(react).toHaveAttribute('aria-selected', 'true')

    await userEvent.click(vue)
    await expect(vue).toHaveAttribute('aria-selected', 'true')
    await expect(react).toHaveAttribute('aria-selected', 'false')
  },
}

/** Link/navigation mode: plain links with current state, no dangling tab-panel ARIA. */
export const LinkNavigation: Story = {
  args: {
    defaultValue: '/',
    options: [
      { label: 'Dashboard', to: '/', value: '/' },
      { label: 'Training', to: '/training', value: '/training' },
    ],
    renderContent: false,
  },
  play: async ({ canvasElement }) => {
    const links = [...canvasElement.querySelectorAll<HTMLAnchorElement>('a[data-part="trigger"]')]
    await expect(links).toHaveLength(2)
    await expect(canvasElement.querySelector('[role="tablist"]')).toBeNull()

    for (const link of links) {
      await expect(link.getAttribute('role')).toBeNull()
      await expect(link.getAttribute('aria-controls')).toBeNull()
    }
    await expect(links[0]?.getAttribute('aria-current')).toBe('page')
  },
}
