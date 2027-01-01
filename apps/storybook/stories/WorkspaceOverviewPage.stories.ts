import { expect, userEvent, waitFor, within } from 'storybook/test'

import WorkspaceOverviewPage from './WorkspaceOverviewPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: WorkspaceOverviewPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Vue d’ensemble autonome d’un espace de travail : navigation, indicateurs, activité, objectifs et projets filtrables. Fixtures locales, sans requête réseau.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Workspace overview',
} satisfies Meta<typeof WorkspaceOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Vue d’ensemble' })).toBeVisible()
    const search = canvas.getByRole('searchbox', { name: 'Rechercher un projet' })
    search.focus()
    await expect(document.activeElement).toBe(search)
  },
}

export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const search = canvas.getByRole('searchbox', { name: 'Rechercher un projet' })
    search.focus()
    await expect(document.activeElement).toBe(search)
    await userEvent.keyboard('Plateforme')
    await waitFor(() => expect(canvas.getByText('Plateforme', { exact: true })).toBeVisible())
    await userEvent.clear(search)
    await waitFor(() => expect(canvas.getByText('Portail client', { exact: true })).toBeVisible())

    const openProject = canvas.getByRole('button', { name: 'Ouvrir Portail client' })
    await expect(openProject.getBoundingClientRect().height).toBeGreaterThanOrEqual(24)
    openProject.focus()
    await expect(document.activeElement).toBe(openProject)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status').textContent).toContain('Portail client')
  },
}

export const ProjectSearchUsesLocalFixtures: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const search = canvas.getByRole('searchbox', { name: 'Rechercher un projet' })

    await userEvent.type(search, 'Plateforme')
    await waitFor(() => expect(canvas.getByText('Plateforme', { exact: true })).toBeVisible())
    await waitFor(() => expect(canvas.queryByText('Portail client', { exact: true })).toBeNull())
    await userEvent.clear(search)
    await waitFor(() => expect(canvas.getByText('Portail client', { exact: true })).toBeVisible())
  },
}

export const FiltersAndCreatesProjects: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Vue d’ensemble' })).toBeVisible()
    await userEvent.click(canvas.getByRole('radio', { name: 'À suivre' }))
    await expect(canvas.getByText('Plateforme', { exact: true })).toBeVisible()
    await waitFor(() => expect(canvas.queryByText('Portail client', { exact: true })).toBeNull())

    await userEvent.click(canvas.getByRole('button', { name: 'Nouveau projet' }))
    await expect(canvas.getByText('Nouveau projet 5', { exact: true })).toBeVisible()
    await expect(canvas.getByRole('status').textContent).toBe('Nouveau projet 5 a été créé.')
  },
}

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('searchbox', { name: 'Rechercher un projet' }), 'zzzz')
    await waitFor(() =>
      expect(canvas.getByText('Aucun projet ne correspond à cette recherche.')).toBeVisible(),
    )
  },
}
