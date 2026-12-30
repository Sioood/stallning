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

export const Default: Story = { args: { state: 'ready' } }
export const Loading: Story = { args: { state: 'loading' } }
export const Empty: Story = { args: { state: 'empty' } }
export const Error: Story = { args: { state: 'error' } }
