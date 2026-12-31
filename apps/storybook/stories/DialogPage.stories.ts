import { expect, userEvent, waitFor, within } from 'storybook/test'

import DialogPage from './DialogPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: DialogPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Parcours de dialogue composés à partir du composant UI de production, avec des actions réalistes d’espace de travail, des jetons de thème sémantiques, la gestion du focus et des mises en page responsives.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'Pages/Dialog',
} satisfies Meta<typeof DialogPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    const editTrigger = canvas.getByRole('button', { name: 'Modifier le projet' })

    await userEvent.click(editTrigger)
    await waitFor(() =>
      expect(
        document.body.querySelector('[data-part="content"][data-state="open"]'),
      ).not.toBeNull(),
    )

    const content = document.body.querySelector<HTMLElement>(
      '[data-part="content"][data-state="open"]',
    )
    const backdrop = document.body.querySelector<HTMLElement>('[data-part="backdrop"]')
    if (!content || !backdrop) throw new Error('Dialog portal and modal backdrop should render')
    await waitFor(() => expect(content.contains(document.activeElement)).toBe(true))

    await expect(content.getAttribute('role')).toBe('dialog')
    await expect(content.getAttribute('aria-modal')).toBe('true')
    await expect(body.getByRole('button', { name: 'Fermer' })).toBeTruthy()
    await expect(backdrop.className).toContain('motion-reduce:animate-none!')
    await expect(content.className).toContain('motion-reduce:animate-none!')
    await expect(content.className).toContain('motion-reduce:transition-none!')

    const titleId = content.getAttribute('aria-labelledby')
    const descriptionId = content.getAttribute('aria-describedby')
    await expect(titleId).not.toBeNull()
    await expect(descriptionId).not.toBeNull()
    await expect(document.getElementById(titleId ?? '')?.textContent).toContain(
      'Modifier les paramètres de l’espace de travail',
    )
    await expect(document.getElementById(descriptionId ?? '')?.textContent).toContain(
      'Mettez à jour les informations',
    )

    const cancelButton = body.getByRole('button', { name: 'Annuler' })
    cancelButton.focus()
    await waitFor(() => expect(cancelButton).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(document.body.querySelector('[data-part="content"]')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(editTrigger))
  },
}

export const FocusManagement: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)

    const searchTrigger = canvas.getByRole('button', { name: 'Rechercher des projets' })
    await userEvent.click(searchTrigger)
    await waitFor(() =>
      expect(
        document.body.querySelector('[data-part="content"][data-state="open"]'),
      ).not.toBeNull(),
    )
    const searchInput = body.getByRole('textbox', { name: 'Nom du projet' })
    await waitFor(() => expect(document.activeElement).toBe(searchInput))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(document.body.querySelector('[data-part="content"]')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(searchTrigger))

    await userEvent.click(canvas.getByRole('button', { name: 'Ouvrir l’exemple de focus' }))
    await waitFor(() =>
      expect(
        document.body.querySelector('[data-part="content"][data-state="open"]'),
      ).not.toBeNull(),
    )
    await userEvent.click(await body.findByRole('button', { name: 'Fermer' }))
    const focusDestination = canvas.getByRole('button', { name: 'Destination du focus' })
    await waitFor(() => expect(document.body.querySelector('[data-part="content"]')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(focusDestination))
  },
}
