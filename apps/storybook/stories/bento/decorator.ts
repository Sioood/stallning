import PreviewModuleShell from './PreviewModuleShell.vue'

import type { Decorator } from '@storybook/vue3'

export interface BentoShellMeta {
  title: string
  category: string
  description: string
}

/** Wraps a bento module in the shared showcase shell (Storybook-only presentation). */
export function bentoShell(shell: BentoShellMeta): Decorator {
  return (story) => ({
    components: { PreviewModuleShell, story },
    setup() {
      return { shell }
    },
    template: `
      <PreviewModuleShell
        :title="shell.title"
        :category="shell.category"
        :description="shell.description"
      >
        <story />
      </PreviewModuleShell>
    `,
  })
}
