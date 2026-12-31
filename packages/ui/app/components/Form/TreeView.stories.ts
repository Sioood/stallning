import { expect, userEvent, waitFor, within } from 'storybook/test'
import { ref } from 'vue'

import Component from './TreeView/index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'
import type { TreeViewCheckedState } from '~/utils/Components/TreeView/checked-state'
import type { TreeViewItem } from '~/utils/Components/TreeView/context'

const items: TreeViewItem[] = [
  {
    children: [
      { id: 'src/app.vue', label: 'app.vue' },
      { id: 'src/main.ts', label: 'main.ts' },
    ],
    id: 'src',
    label: 'src',
  },
  {
    children: [{ id: 'docs/spec.md', label: 'spec.md' }],
    id: 'docs',
    label: 'docs',
  },
  { id: 'README.md', label: 'README.md' },
]

const meta = {
  args: {
    helperText: 'Select the permissions to grant.',
    intent: 'primary',
    items,
    label: 'Permissions',
    selectionMode: 'multiple',
    size: 'md',
  },
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/TreeView',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable canvas story — checkbox tree with a non-labelling heading and helper text. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('tree', { name: 'Permissions' })).toBeVisible()
    await expect(canvas.getByText('Select the permissions to grant.')).toBeVisible()
    await expect(canvas.getByText('Permissions')).toBeVisible()
  },
}

/** Clicking a leaf checkbox updates the checked state. */
export const CheckboxSelection: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', { name: /README\.md/ })

    await expect(checkbox).not.toBeChecked()
    await userEvent.click(checkbox)
    await waitFor(() => expect(checkbox).toBeChecked())
  },
  render: () => ({
    components: { UIFormTreeView: Component },
    setup() {
      const model = ref<TreeViewCheckedState>({ branches: {}, leaves: {}, value: [] })
      return { items, model }
    },
    template: `
      <div class="max-w-md p-4">
        <UIFormTreeView
          v-model="model"
          helper-text="Select the permissions to grant."
          label="Permissions"
          :items="items"
        />
      </div>
    `,
  }),
}

/** Invalid state shows the error message alongside the tree. */
export const Error: Story = {
  args: {
    error: 'Select at least one permission.',
    invalid: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('Select at least one permission.')).toBeVisible()
    await expect(canvas.getByRole('tree', { name: 'Permissions' })).toBeVisible()
  },
}

/** Single selection mode restricts checked nodes to one. */
export const SingleSelection: Story = {
  args: {
    selectionMode: 'single',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('tree', { name: 'Permissions' })).toBeVisible()
    await expect(canvas.getByRole('checkbox', { name: /README\.md/ })).toBeVisible()
  },
  render: () => ({
    components: { UIFormTreeView: Component },
    setup() {
      const model = ref<TreeViewCheckedState>({ branches: {}, leaves: {}, value: [] })
      return { items, model }
    },
    template: `
      <div class="max-w-md p-4">
        <UIFormTreeView
          v-model="model"
          label="Permissions"
          :items="items"
          selection-mode="single"
        />
      </div>
    `,
  }),
}

/** Label, helper, error, and single-selection variants side by side. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('tree', { name: 'Permissions' })).toBeVisible()
    await expect(canvas.getByRole('tree', { name: 'Rôles' })).toBeVisible()
    await expect(canvas.getByRole('tree', { name: 'Documents' })).toBeVisible()
    await expect(canvas.getByText('Select at least one permission.')).toBeVisible()
  },
  render: () => ({
    components: { UIFormTreeView: Component },
    setup() {
      const defaultModel = ref<TreeViewCheckedState>({ branches: {}, leaves: {}, value: [] })
      const errorModel = ref<TreeViewCheckedState>({ branches: {}, leaves: {}, value: [] })
      const singleModel = ref<TreeViewCheckedState>({ branches: {}, leaves: {}, value: [] })
      const smallModel = ref<TreeViewCheckedState>({ branches: {}, leaves: {}, value: [] })
      return { defaultModel, errorModel, items, singleModel, smallModel }
    },
    template: `
      <div class="grid gap-6 p-4 sm:grid-cols-2">
        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">label + helper</span>
          <UIFormTreeView
            v-model="defaultModel"
            helper-text="Select the permissions to grant."
            label="Permissions"
            :items="items"
          />
        </div>

        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">error</span>
          <UIFormTreeView
            v-model="errorModel"
            error="Select at least one permission."
            :invalid="true"
            label="Rôles"
            :items="items"
          />
        </div>

        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">single selection</span>
          <UIFormTreeView
            v-model="singleModel"
            label="Documents"
            :items="items"
            selection-mode="single"
          />
        </div>

        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="txt-mono-caption text-neutral-text-muted">small size</span>
          <UIFormTreeView
            v-model="smallModel"
            label="Accès"
            :items="items"
            size="sm"
          />
        </div>
      </div>
    `,
  }),
}
