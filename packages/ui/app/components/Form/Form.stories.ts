import { expect, userEvent, waitFor, within } from 'storybook/test'
import { ref } from 'vue'
import { z } from 'zod'

import UIButton from '~ui/app/components/Button.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'

import Component from './index.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  component: Component,
  tags: ['autodocs'],
  title: 'UI/Form/Form',
} satisfies Meta<typeof Component>

export default meta
type Story = StoryObj<typeof meta>

/** Minimal schema-driven form — fill and submit emits the transformed values. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: /Name/ })
    await userEvent.type(input, 'Alice')
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await waitFor(() => {
      expect(canvas.getByTestId('form-submitted').textContent).toContain('Alice')
    })
  },
  render: () => ({
    components: { UIButton, UIForm: Component, UIFormInput },
    setup() {
      const schema = z.object({
        name: z.string().trim().min(2),
      })
      const defaultValues = { name: '' }
      const fields = {
        name: {
          as: UIFormInput,
          props: { label: 'Name', name: 'name', required: true },
        },
      }
      const layout = ['name']
      const submitted = ref('')
      function onSubmit(value: { name: string }) {
        submitted.value = JSON.stringify(value)
      }

      return { defaultValues, fields, layout, onSubmit, schema, submitted }
    },
    template: `
      <div class="max-w-sm p-4">
        <UIForm
          :schema="schema"
          :default-values="defaultValues"
          :fields="fields"
          :layout="layout"
          @submit="onSubmit"
        >
          <template #actions="{ isSubmitting }">
            <UIButton type="submit" text="Submit" :disabled="isSubmitting" />
          </template>
        </UIForm>
        <p
          v-if="submitted"
          data-testid="form-submitted"
          class="txt-caption text-neutral-text-subtle"
        >
          Submitted: {{ submitted }}
        </p>
      </div>
    `,
  }),
}
