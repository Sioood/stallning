import { expect, userEvent, waitFor, within } from 'storybook/test'

import Component from './index.vue'
import Item from './Item.vue'
import ItemContent from './ItemContent.vue'
import ItemIndicator from './ItemIndicator.vue'
import ItemTrigger from './ItemTrigger.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const accordionComponents = {
  UIAccordion: Component,
  UIAccordionItem: Item,
  UIAccordionItemContent: ItemContent,
  UIAccordionItemIndicator: ItemIndicator,
  UIAccordionItemTrigger: ItemTrigger,
}

const meta = {
  args: {
    collapsible: true,
    defaultValue: ['shipping'],
    intent: 'neutral',
    multiple: false,
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Accordion/AccordionItem',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — vertical accordion built from the UI Accordion primitives. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const shipping = canvas.getByRole('button', { name: 'Livraison' })
    const billing = canvas.getByRole('button', { name: 'Facturation' })

    await expect(shipping).toHaveAttribute('aria-expanded', 'true')
    await expect(billing).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(billing)
    await waitFor(() => expect(billing).toHaveAttribute('aria-expanded', 'true'))
    await expect(shipping).toHaveAttribute('aria-expanded', 'false')
  },
  render: (args) => ({
    components: accordionComponents,
    setup: () => ({ args }),
    template: `
      <div class="max-w-xl p-4">
        <UIAccordion v-bind="args">
          <UIAccordionItem value="shipping">
            <UIAccordionItemTrigger>
              Livraison
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Expédition sous 2 jours ouvrés.
            </UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="billing">
            <UIAccordionItemTrigger>
              Facturation
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Facture envoyée par e-mail.
            </UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="returns">
            <UIAccordionItemTrigger>
              Retours
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Retour gratuit sous 30 jours.
            </UIAccordionItemContent>
          </UIAccordionItem>
        </UIAccordion>
      </div>
    `,
  }),
}

/** ArrowDown/ArrowUp, Home, and End move focus between triggers; Enter toggles a panel. */
export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const shipping = canvas.getByRole('button', { name: 'Livraison' })
    const billing = canvas.getByRole('button', { name: 'Facturation' })
    const returns = canvas.getByRole('button', { name: 'Retours' })

    shipping.focus()
    await expect(shipping).toHaveFocus()

    await userEvent.keyboard('{ArrowDown}')
    await expect(billing).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(returns).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(shipping).toHaveFocus()

    await expect(shipping).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(shipping).toHaveAttribute('aria-expanded', 'false'))
  },
  render: (args) => ({
    components: accordionComponents,
    setup: () => ({ args }),
    template: `
      <div class="max-w-xl p-4">
        <UIAccordion v-bind="args">
          <UIAccordionItem value="shipping">
            <UIAccordionItemTrigger>
              Livraison
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Expédition sous 2 jours ouvrés.
            </UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="billing">
            <UIAccordionItemTrigger>
              Facturation
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Facture envoyée par e-mail.
            </UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="returns">
            <UIAccordionItemTrigger>
              Retours
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Retour gratuit sous 30 jours.
            </UIAccordionItemContent>
          </UIAccordionItem>
        </UIAccordion>
      </div>
    `,
  }),
}

/** `multiple` keeps previously open panels open. */
export const Multiple: Story = {
  args: {
    defaultValue: ['shipping', 'billing'],
    multiple: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const shipping = canvas.getByRole('button', { name: 'Livraison' })
    const billing = canvas.getByRole('button', { name: 'Facturation' })
    const returns = canvas.getByRole('button', { name: 'Retours' })

    await userEvent.click(returns)
    await waitFor(() => expect(returns).toHaveAttribute('aria-expanded', 'true'))
    await expect(shipping).toHaveAttribute('aria-expanded', 'true')
    await expect(billing).toHaveAttribute('aria-expanded', 'true')
  },
  render: (args) => ({
    components: accordionComponents,
    setup: () => ({ args }),
    template: `
      <div class="max-w-xl p-4">
        <UIAccordion v-bind="args">
          <UIAccordionItem value="shipping">
            <UIAccordionItemTrigger>
              Livraison
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Expédition sous 2 jours ouvrés.
            </UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="billing">
            <UIAccordionItemTrigger>
              Facturation
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Facture envoyée par e-mail.
            </UIAccordionItemContent>
          </UIAccordionItem>
          <UIAccordionItem value="returns">
            <UIAccordionItemTrigger>
              Retours
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Retour gratuit sous 30 jours.
            </UIAccordionItemContent>
          </UIAccordionItem>
        </UIAccordion>
      </div>
    `,
  }),
}

/** A disabled accordion ignores pointer activation. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const shipping = within(canvasElement).getByRole('button', { name: 'Livraison' })

    await expect(shipping).toBeDisabled()
    await expect(shipping).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(shipping, { pointerEventsCheck: 0 })
    await expect(shipping).toHaveAttribute('aria-expanded', 'true')
  },
  render: (args) => ({
    components: accordionComponents,
    setup: () => ({ args }),
    template: `
      <div class="max-w-xl p-4">
        <UIAccordion v-bind="args">
          <UIAccordionItem value="shipping">
            <UIAccordionItemTrigger>
              Livraison
              <UIAccordionItemIndicator />
            </UIAccordionItemTrigger>
            <UIAccordionItemContent>
              Expédition sous 2 jours ouvrés.
            </UIAccordionItemContent>
          </UIAccordionItem>
        </UIAccordion>
      </div>
    `,
  }),
}

/** All intents rendered with the shared Accordion primitives. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    for (const intent of ['neutral', 'primary', 'secondary', 'accent'] as const) {
      const trigger = canvas.getByRole('button', { name: `${intent} — Livraison` })
      await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    }
  },
  render: () => ({
    components: accordionComponents,
    setup: () => ({ intents: ['neutral', 'primary', 'secondary', 'accent'] }),
    template: `
      <div class="grid gap-6 p-4 sm:grid-cols-2">
        <div
          v-for="intent in intents"
          :key="intent"
          class="flex min-w-0 flex-col gap-1.5"
        >
          <span class="txt-mono-caption text-neutral-text-muted">{{ intent }}</span>
          <UIAccordion :default-value="['shipping']" :intent="intent">
            <UIAccordionItem value="shipping">
              <UIAccordionItemTrigger>
                {{ intent }} — Livraison
                <UIAccordionItemIndicator />
              </UIAccordionItemTrigger>
              <UIAccordionItemContent>
                Expédition sous 2 jours ouvrés.
              </UIAccordionItemContent>
            </UIAccordionItem>
            <UIAccordionItem value="billing">
              <UIAccordionItemTrigger>
                {{ intent }} — Facturation
                <UIAccordionItemIndicator />
              </UIAccordionItemTrigger>
              <UIAccordionItemContent>
                Facture envoyée par e-mail.
              </UIAccordionItemContent>
            </UIAccordionItem>
          </UIAccordion>
        </div>
      </div>
    `,
  }),
}
