import { expect, userEvent, within } from 'storybook/test'

import GlobalSearchPage from './GlobalSearchPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: GlobalSearchPage,
  parameters: {
    docs: {
      description: {
        component:
          'Recherche globale autonome avec filtres, navigation clavier et résultats déterministes.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Global Search',
} satisfies Meta<typeof GlobalSearchPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const SearchAndKeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const search = canvas.getByRole('searchbox', { name: 'Rechercher dans le workspace' })
    await userEvent.type(search, 'checkout')
    await canvas.findByText('checkout-api', { exact: true })
    await userEvent.click(canvas.getByRole('button', { name: 'Services' }))
    await expect(canvas.getAllByRole('option')).toHaveLength(1)
    await userEvent.clear(search)
    await expect(search).toHaveValue('')
    await userEvent.click(search)
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('search-indexer sélectionné')
    await userEvent.type(search, 'service')
    await expect(search).toHaveValue('service')
    await userEvent.keyboard('{Escape}')
    await expect(search).toHaveValue('')
    await expect(search).not.toHaveFocus()
  },
}
