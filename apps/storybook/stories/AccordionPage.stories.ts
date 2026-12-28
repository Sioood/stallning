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
          'Accordion showcase using the production UI components, Ark UI state management, semantic theme tokens, and responsive layouts.',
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
  if (!panel) throw new Error('Accordion panel not found for reduced-motion assertion')

  await expect(panel.classList.contains('motion-reduce:animate-none!')).toBe(true)
  await expect(panel.classList.contains('motion-reduce:duration-0')).toBe(true)

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const style = getComputedStyle(panel)
    await expect(style.animationName).toBe('none')
    await expect(style.animationDuration).toBe('0s')
  }
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const basicHeading = canvas.getByRole('heading', { name: 'Default behavior' })
    const basicSection = basicHeading.parentElement?.nextElementSibling
    const basic = basicSection ? within(basicSection as HTMLElement) : canvas
    const componentTrigger = basic.getByRole('button', {
      name: /what does this component provide/i,
    })
    const multipleTrigger = basic.getByRole('button', {
      name: /can more than one section stay open/i,
    })

    await expect(componentTrigger.getAttribute('aria-expanded')).toBe('true')
    await expect(multipleTrigger.getAttribute('aria-expanded')).toBe('false')
    await userEvent.click(multipleTrigger)
    await waitFor(() => expect(multipleTrigger.getAttribute('aria-expanded')).toBe('true'))

    for (const intent of ['neutral', 'primary', 'secondary', 'accent'] as const) {
      const intentTrigger = canvas.getByRole('button', { name: `${intent} intent` })
      await expect(intentTrigger.getAttribute('aria-expanded')).toBe('true')
      await expect(intentTrigger.className).toContain(`text-${intent}-text`)
      const intentPanel = canvasElement.querySelector(`[data-intent="${intent}"]`)
      await expect(intentPanel?.className).toContain(`border-${intent}-border`)
    }

    const disabledHeading = canvas.getByRole('heading', { name: 'Disabled item' })
    const disabledSection = disabledHeading.parentElement?.nextElementSibling
    const disabled = disabledSection ? within(disabledSection as HTMLElement) : canvas
    const unavailable = disabled.getByRole('button', { name: /unavailable section/i })
    await expect(unavailable.hasAttribute('disabled')).toBe(true)

    const horizontalHeading = canvas.getByRole('heading', { name: 'Horizontal orientation' })
    const horizontalRoot = horizontalHeading.parentElement?.nextElementSibling?.querySelector(
      '[data-orientation="horizontal"]',
    )
    await expect(horizontalRoot).not.toBeNull()

    componentTrigger.focus()
    await userEvent.keyboard('{Enter}')
    await expect(componentTrigger.getAttribute('aria-expanded')).toBe('true')
    await assertReducedMotion(canvasElement)
  },
}
