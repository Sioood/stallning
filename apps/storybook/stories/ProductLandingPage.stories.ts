import { expect, userEvent, within } from 'storybook/test'

import ProductLandingPage from './ProductLandingPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: ProductLandingPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Editorial product landing page with an original CSS vessel illustration, selectable glaze, expandable product details, and local-only bag feedback.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Product landing',
} satisfies Meta<typeof ProductLandingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const SelectGlazeAndAddToBag: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Moss' }))
    await expect(canvas.getByRole('button', { name: 'Moss' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Clay' })).toHaveFocus()
    await userEvent.tab()
    const addToBag = canvas.getByRole('button', { name: 'Add to bag — $68' })
    await expect(addToBag).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('button', { name: 'Added to bag ✓' })).toBeVisible()
  },
}
