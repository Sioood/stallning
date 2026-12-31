import { useNuxtApp } from '#app'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { defineComponent, h, onBeforeUnmount, reactive } from 'vue'

import { useToast } from '../composables/useToast'

import Button from './Button.vue'
import PwaNotifier from './PwaNotifier.client.vue'
import Toast from './Toast.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

interface PwaState {
  offlineReady: boolean
  needRefresh: boolean
  updateServiceWorker: () => Promise<void>
}

function createHarness(initial: Partial<Pick<PwaState, 'offlineReady' | 'needRefresh'>> = {}) {
  const updateServiceWorker = fn(() => Promise.resolve())
  let pauseToasts: (() => void) | undefined
  const component = defineComponent({
    setup() {
      const toaster = useToast()
      toaster.value?.remove()
      pauseToasts = () => toaster.value?.pause()
      onBeforeUnmount(() => {
        toaster.value?.remove()
      })
      const pwa = reactive<PwaState>({
        needRefresh: initial.needRefresh ?? false,
        offlineReady: initial.offlineReady ?? false,
        updateServiceWorker,
      })
      const nuxtApp = useNuxtApp()
      nuxtApp.$pwa = pwa

      return () =>
        h('main', { class: 'min-h-48 p-4' }, [
          h('div', { class: 'flex flex-wrap gap-2' }, [
            h(Button, {
              onClick: () => {
                pwa.offlineReady = true
              },
              text: 'Activer hors ligne',
            }),
            h(Button, {
              onClick: () => {
                pwa.needRefresh = true
              },
              text: 'Rendre la mise à jour disponible',
            }),
            h(Button, {
              onClick: () => {
                pwa.needRefresh = false
              },
              text: 'Effacer la mise à jour',
              variant: 'subtle',
            }),
          ]),
          h(PwaNotifier),
          h(Toast),
        ])
    },
  })

  return { component, pauseToasts: () => pauseToasts?.(), updateServiceWorker }
}

const initial = createHarness()
const initiallyOfflineReady = createHarness({ offlineReady: true })
const initiallyNeedRefresh = createHarness({ needRefresh: true })

const meta = {
  component: PwaNotifier,
  parameters: {
    docs: {
      description: {
        component:
          'PWA state drives the real UI Toast primitive. Controls simulate service-worker state transitions.',
      },
    },
  },
  title: 'UI/Feedback/PwaNotifier',
} satisfies Meta<typeof PwaNotifier>

export default meta
type Story = StoryObj<typeof meta>

export const StateTransitions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const page = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Activer hors ligne' }))
    await waitFor(() => expect(page.getByText('Hors ligne disponible')).toBeVisible())
    const closeTrigger = canvasElement.ownerDocument.querySelector<HTMLButtonElement>(
      '[data-part="close-trigger"]',
    )
    await waitFor(() => expect(closeTrigger).toBeVisible())
    await userEvent.click(closeTrigger!)

    await userEvent.click(canvas.getByRole('button', { name: 'Rendre la mise à jour disponible' }))
    const reload = page.getByRole('button', { name: 'Recharger' })
    await waitFor(() => expect(reload).toBeVisible())
    initial.pauseToasts()
    reload.focus()
    await expect(reload).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(initial.updateServiceWorker).toHaveBeenCalledOnce())
  },
  render: () => h(initial.component),
}

export const OfflineReadyInitiallyTrue: Story = {
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        within(canvasElement.ownerDocument.body).getByText('Hors ligne disponible'),
      ).toBeVisible(),
    )
    initiallyOfflineReady.pauseToasts()
  },
  render: () => h(initiallyOfflineReady.component),
}

export const NeedRefreshInitiallyTrue: Story = {
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body)
    const reload = page.getByRole('button', { name: 'Recharger' })
    await waitFor(() => expect(reload).toBeVisible())
    initiallyNeedRefresh.pauseToasts()
    await userEvent.click(reload)
    await waitFor(() => expect(initiallyNeedRefresh.updateServiceWorker).toHaveBeenCalledOnce())
  },
  render: () => h(initiallyNeedRefresh.component),
}
