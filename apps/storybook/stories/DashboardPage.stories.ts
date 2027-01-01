import { expect, userEvent, waitFor, within } from 'storybook/test'

import DashboardPage from './DashboardPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: { traceHref: '?path=/story/pages-trace-detail--default' },
  component: DashboardPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Dashboard d’observabilité autonome : fixtures fixes, filtres locaux et scénarios d’état explicites. Aucune connexion réseau.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Dashboard',
} satisfies Meta<typeof DashboardPage>

export default meta
type Story = StoryObj<typeof meta>

const emptyHeading = 'Aucune trace pour cette recherche'

export const Default: Story = {
  args: { state: 'ready' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('tr_8f31c4a2', { exact: true })).toBeVisible()
    await expect(canvas.queryByText(emptyHeading)).toBeNull()

    await userEvent.click(canvas.getByRole('radio', { name: 'Vide' }))
    await waitFor(() => expect(canvas.getByRole('heading', { name: emptyHeading })).toBeVisible())
    await expect(canvas.queryByText('tr_8f31c4a2', { exact: true })).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Effacer les filtres' })).toBeVisible()

    await userEvent.click(canvas.getByRole('radio', { name: 'Données' }))
    await waitFor(() => expect(canvas.getByText('tr_8f31c4a2', { exact: true })).toBeVisible())
    await expect(canvas.queryByText(emptyHeading)).toBeNull()
  },
}

export const Loading: Story = { args: { state: 'loading' } }

export const Empty: Story = {
  args: { state: 'empty' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('heading', { name: emptyHeading })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Effacer les filtres' }))
    await waitFor(() => expect(canvas.getByText('tr_8f31c4a2', { exact: true })).toBeVisible())
    await expect(canvas.queryByText(emptyHeading)).toBeNull()

    await userEvent.click(canvas.getByRole('radio', { name: 'Vide' }))
    await waitFor(() => expect(canvas.getByRole('heading', { name: emptyHeading })).toBeVisible())
    await expect(canvas.queryByText('tr_8f31c4a2', { exact: true })).toBeNull()
  },
}

export const Error: Story = { args: { state: 'error' } }

export const SearchFiltersAndClearsTraces: Story = {
  args: { state: 'ready' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const search = canvas.getByRole('searchbox', { name: 'Rechercher dans les traces' })

    await userEvent.type(search, 'checkout-api')
    await waitFor(() => expect(canvas.queryByText('tr_7b20d19e', { exact: true })).toBeNull())
    await userEvent.click(canvas.getByRole('button', { name: 'Effacer la saisie' }))
    await waitFor(() => expect(canvas.getByText('tr_7b20d19e', { exact: true })).toBeVisible())

    await userEvent.type(search, 'zzzz')
    await waitFor(() => expect(canvas.getByRole('heading', { name: emptyHeading })).toBeVisible())
    await expect(canvas.queryByText('tr_8f31c4a2', { exact: true })).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Effacer les filtres' }))
    await waitFor(() => expect(canvas.getByText('tr_7b20d19e', { exact: true })).toBeVisible())
    await expect(canvas.queryByText(emptyHeading)).toBeNull()
  },
}

export const PeriodSelectionUpdatesDashboardData: Story = {
  args: { state: 'ready' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const chart = canvasElement.querySelector('.signal-figure pre')

    if (!chart) throw new Error('Dashboard signal chart not found')

    const initialChart = chart.textContent
    const spark = canvasElement.querySelector('.spark')

    if (!spark) throw new Error('Dashboard trace spark bars not found')

    const sparkValues = () => Array.from(spark.querySelectorAll('i'), (bar) => bar.style.height)

    await expect(canvas.getByText('28 491', { exact: true }).textContent).toBe('28 491')
    await expect(canvas.getByText('tr_8f31c4a2', { exact: true }).textContent).toBe('tr_8f31c4a2')
    await expect(sparkValues()).toEqual(['34%', '47%', '42%', '68%', '58%', '76%', '64%', '90%'])

    await userEvent.click(canvas.getByRole('radio', { name: '24 h' }))
    await expect(canvas.getByText('4 208', { exact: true }).textContent).toBe('4 208')
    await expect(sparkValues()).toEqual(['22%', '38%', '48%', '71%', '63%', '53%', '78%', '64%'])
    await expect(canvas.getByText('tr_24h_8f31c4a2', { exact: true }).textContent).toBe(
      'tr_24h_8f31c4a2',
    )
    await expect(canvas.queryByText('tr_8f31c4a2', { exact: true })).toBeNull()
    await expect(chart.textContent).not.toBe(initialChart)

    const dayChart = chart.textContent
    await userEvent.click(canvas.getByRole('radio', { name: '30 jours' }))
    await expect(canvas.getByText('112 480', { exact: true }).textContent).toBe('112 480')
    await expect(canvas.getByText('tr_30d_8f31c4a2', { exact: true }).textContent).toBe(
      'tr_30d_8f31c4a2',
    )
    await expect(canvas.queryByText('tr_24h_8f31c4a2', { exact: true })).toBeNull()
    await expect(chart.textContent).not.toBe(dayChart)
    await expect(sparkValues()).toEqual(['52%', '48%', '65%', '59%', '72%', '68%', '81%', '74%'])

    await userEvent.click(canvas.getByRole('radio', { name: '7 jours' }))
    await expect(canvas.getByText('28 491', { exact: true }).textContent).toBe('28 491')
    await expect(canvas.getByText('tr_8f31c4a2', { exact: true }).textContent).toBe('tr_8f31c4a2')
    await expect(sparkValues()).toEqual(['34%', '47%', '42%', '68%', '58%', '76%', '64%', '90%'])
    await expect(chart.textContent).toBe(initialChart)
  },
}
