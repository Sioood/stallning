import { expect, userEvent, waitFor, within } from 'storybook/test'

import TraceDetailPage from './TraceDetailPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    backHref: '?path=/story/pages-dashboard--default',
    homeHref: '?path=/story/pages-dashboard--default',
  },
  component: TraceDetailPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Détail de trace autonome : chronologie interactive, attributs et événements dérivés de fixtures fixes, sans requête réseau.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Trace detail',
} satisfies Meta<typeof TraceDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { state: 'ready' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('heading', { name: 'POST /v1/checkout/confirm' })).toBeVisible()

    const spanTrigger = canvas.getByRole('button', { name: /verify_session/ })
    await expect(spanTrigger.getAttribute('aria-expanded')).toBe('false')
    spanTrigger.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(spanTrigger.getAttribute('aria-expanded')).toBe('true'))
    await waitFor(() => expect(canvas.getByText(/Jeton vérifié/)).toBeVisible())

    const timelineTab = canvas.getByRole('tab', { name: /Chronologie/ })
    const attributesTab = canvas.getByRole('tab', { name: /Attributs/ })
    timelineTab.focus()
    await expect(document.activeElement).toBe(timelineTab)
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(attributesTab.getAttribute('aria-selected')).toBe('true'))
    await expect(
      await canvas.findByRole('heading', { name: 'Attributs de la trace' }),
    ).toBeVisible()

    const pinButton = canvas.getByRole('button', { name: /Épingler/ })
    await userEvent.click(pinButton)
    await expect(pinButton.getAttribute('aria-pressed')).toBe('true')
  },
}

export const Loading: Story = {
  args: { state: 'loading' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Lecture de la trace…')).toBeVisible()
  },
}

export const Empty: Story = {
  args: { state: 'empty' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Cette trace ne contient aucun span')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Afficher la trace exemple' })).toBeVisible()
    await expect(canvas.queryByRole('tab', { name: /Chronologie/ })).toBeNull()
  },
}

export const EmptyRetry: Story = {
  args: { state: 'empty' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Afficher la trace exemple' }))
    await expect(
      await canvas.findByRole('heading', { name: 'POST /v1/checkout/confirm' }),
    ).toBeVisible()
    await expect(canvas.getByRole('tab', { name: /Chronologie/ })).toBeVisible()
  },
}

export const Error: Story = {
  args: { state: 'error' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('alert')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Réessayer' })).toBeVisible()
    await expect(canvas.queryByRole('tab', { name: /Chronologie/ })).toBeNull()
  },
}

export const ErrorRetry: Story = {
  args: { state: 'error' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const retry = canvas.getByRole('button', { name: 'Réessayer' })
    retry.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(canvas.getByRole('heading', { name: 'POST /v1/checkout/confirm' })).toBeVisible(),
    )
    await expect(canvas.getByRole('tab', { name: /Chronologie/ })).toBeVisible()
  },
}
