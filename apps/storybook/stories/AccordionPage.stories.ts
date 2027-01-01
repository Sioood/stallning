import { expect, userEvent, waitFor, within } from 'storybook/test'

import AccordionPage from './AccordionPage.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: AccordionPage,
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Vitrine de l’accordéon utilisant les composants UI de production, la gestion d’état Ark UI, les jetons de thème sémantiques et des mises en page responsives.',
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  title: 'UI/Accordion/Accordion',
} satisfies Meta<typeof AccordionPage>

export default meta
type Story = StoryObj<typeof meta>

async function assertReducedMotion(canvasElement: HTMLElement) {
  const panel = canvasElement.querySelector<HTMLElement>('[data-part="item-content"]')
  if (!panel) {
    throw new Error('Panneau d’accordéon introuvable pour l’assertion de mouvement réduit')
  }

  await expect(panel.classList.contains('motion-reduce:animate-none!')).toBe(true)
  await expect(panel.classList.contains('motion-reduce:duration-0')).toBe(true)

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const style = getComputedStyle(panel)
    await expect(style.animationName).toBe('none')
    await expect(style.animationDuration).toBe('0s')
  }
}

const intentLabels = {
  accent: 'accent',
  neutral: 'neutre',
  primary: 'primaire',
  secondary: 'secondaire',
} as const

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Accordéon' })).toBeVisible()
    const basicHeading = canvas.getByRole('heading', { name: 'Comportement par défaut' })
    const basicSection = basicHeading.parentElement?.nextElementSibling
    const basic = basicSection ? within(basicSection as HTMLElement) : canvas
    const componentTrigger = basic.getByRole('button', {
      name: /que fournit ce composant/i,
    })
    const multipleTrigger = basic.getByRole('button', {
      name: /plusieurs sections peuvent-elles rester ouvertes/i,
    })

    await expect(componentTrigger.getAttribute('aria-expanded')).toBe('true')
    await expect(multipleTrigger.getAttribute('aria-expanded')).toBe('false')
    await userEvent.click(multipleTrigger)
    await waitFor(() => expect(multipleTrigger.getAttribute('aria-expanded')).toBe('true'))

    for (const [intent, label] of Object.entries(intentLabels)) {
      const intentTrigger = canvas.getByRole('button', { name: `Intention ${label}` })
      await expect(intentTrigger.getAttribute('aria-expanded')).toBe('true')
      await expect(intentTrigger.className).toContain(`text-${intent}-text`)
      const intentPanel = canvasElement.querySelector(`[data-intent="${intent}"]`)
      await expect(intentPanel?.className).toContain(`border-${intent}-border`)
    }

    const disabledHeading = canvas.getByRole('heading', { name: 'Élément désactivé' })
    const disabledSection = disabledHeading.parentElement?.nextElementSibling
    const disabled = disabledSection ? within(disabledSection as HTMLElement) : canvas
    const unavailable = disabled.getByRole('button', { name: /section indisponible/i })
    await expect(unavailable.hasAttribute('disabled')).toBe(true)

    const horizontalHeading = canvas.getByRole('heading', { name: 'Orientation horizontale' })
    const horizontalRoot = horizontalHeading.parentElement?.nextElementSibling?.querySelector(
      '[data-orientation="horizontal"]',
    )
    await expect(horizontalRoot).not.toBeNull()

    const retention = canvas.getByRole('button', { name: 'Politique de conservation' })
    await expect(canvas.getByText('Conservation')).toBeVisible()
    await userEvent.click(retention)
    await expect(canvas.getByText('Aucun panneau ouvert')).toBeVisible()

    componentTrigger.focus()
    await userEvent.keyboard('{Enter}')
    await expect(componentTrigger.getAttribute('aria-expanded')).toBe('true')
    await assertReducedMotion(canvasElement)
  },
}
