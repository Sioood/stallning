<script setup lang="ts">
import { useDialog } from '@ark-ui/vue/dialog'
import { shallowRef, useTemplateRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIDialog from '~ui/app/components/Dialog/index.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIFormTextarea from '~ui/app/components/Form/Textarea.vue'

const controlledOpen = shallowRef(false)
const activeProduct = shallowRef<string | null>(null)
const finalFocusButton = useTemplateRef<InstanceType<typeof UIButton>>('finalFocusButton')
const searchInput = useTemplateRef<InstanceType<typeof UIFormInput>>('searchInput')
const providerDialog = useDialog({ defaultOpen: false })
const workspaceName = shallowRef('Northstar workspace')
const workspaceSummary = shallowRef('Product operations')
const projectSearch = shallowRef('')

function getFinalFocusButton() {
  return finalFocusButton.value?.getControlElement() ?? null
}

function getSearchInput() {
  return searchInput.value?.getControlElement() ?? null
}

const intents = ['neutral', 'primary', 'secondary', 'accent'] as const
const sizes = ['sm', 'md', 'lg', 'full'] as const
const products = {
  jacket: {
    description: 'Waterproof shell for alpine conditions.',
    name: 'Shell Jacket',
    price: '$240',
  },
  pack: {
    description: 'A 30L daypack with a hydration sleeve.',
    name: 'Summit Pack',
    price: '$180',
  },
  shoes: { description: 'Lightweight trail running shoes.', name: 'Trail Runners', price: '$120' },
} as const
</script>

<template>
  <main class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 md:px-8">
    <header class="flex flex-col gap-2 border-b border-neutral-border pb-6">
      <p class="txt-label text-neutral-text-subtle">UI / Dialog</p>
      <h1 class="txt-h2 text-neutral-text">Focused decisions, clear context</h1>
      <p class="txt-base max-w-2xl text-neutral-text-subtle">
        A project settings flow demonstrates the Dialog component in context, with focused examples
        for confirmation, sizing, scrolling, and programmatic control.
      </p>
    </header>

    <section class="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <UICardBase
        intent="neutral"
        variant="default"
        size="md"
        :ui="{ body: 'flex flex-col gap-6 p-5' }"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="flex flex-col gap-1">
            <h2 class="txt-h4 text-neutral-text">Northstar workspace</h2>
            <p class="txt-base text-neutral-text-subtle">Product operations · Updated just now</p>
          </div>
          <UIBadge intent="neutral" label="Private" size="sm" variant="subtle" />
        </div>
        <div class="grid gap-4 border-y border-neutral-border py-4 sm:grid-cols-3">
          <div>
            <p class="txt-caption text-neutral-text-subtle">Members</p>
            <p class="txt-h5 text-neutral-text">12 people</p>
          </div>
          <div>
            <p class="txt-caption text-neutral-text-subtle">Visibility</p>
            <p class="txt-h5 text-neutral-text">Invite only</p>
          </div>
          <div>
            <p class="txt-caption text-neutral-text-subtle">Region</p>
            <p class="txt-h5 text-neutral-text">Europe</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <UIDialog
            title="Edit workspace settings"
            description="Update the details your team uses to identify this workspace."
            size="md"
          >
            <template #trigger>
              <UIButton type="button" intent="primary">Edit project</UIButton>
            </template>
            <template #default>
              <div class="flex flex-col gap-4">
                <UIFormInput
                  id="workspace-name"
                  v-model="workspaceName"
                  label="Workspace name"
                  aria-label="Workspace name"
                />
                <UIFormTextarea
                  id="workspace-summary"
                  v-model="workspaceSummary"
                  label="Short description"
                  aria-label="Short description"
                  :rows="3"
                />
                <p class="txt-caption text-neutral-text-subtle">
                  Changes are visible to everyone with workspace access.
                </p>
              </div>
            </template>
            <template #footer="{ dialog }">
              <div class="flex flex-wrap justify-end gap-2">
                <UIButton
                  type="button"
                  variant="subtle"
                  intent="neutral"
                  @click="dialog.setOpen(false)"
                  >Cancel</UIButton
                >
                <UIButton type="button" intent="primary" @click="dialog.setOpen(false)"
                  >Save changes</UIButton
                >
              </div>
            </template>
          </UIDialog>

          <UIDialog
            role="alertdialog"
            title="Archive this workspace?"
            description="Members will lose access, but an owner can restore it later."
            intent="accent"
            :close-on-interact-outside="false"
          >
            <template #trigger>
              <UIButton type="button" variant="subtle" intent="neutral">Archive workspace</UIButton>
            </template>
            <template #default>
              <p class="txt-base text-neutral-text">
                The workspace and its projects will be moved to your archived list.
              </p>
            </template>
            <template #footer="{ dialog }">
              <div class="flex flex-wrap justify-end gap-2">
                <UIButton
                  type="button"
                  variant="subtle"
                  intent="neutral"
                  @click="dialog.setOpen(false)"
                  >Keep workspace</UIButton
                >
                <UIButton type="button" intent="accent" @click="dialog.setOpen(false)"
                  >Archive</UIButton
                >
              </div>
            </template>
          </UIDialog>
        </div>
      </UICardBase>

      <UICardBase
        intent="neutral"
        variant="default"
        size="md"
        :ui="{ body: 'flex flex-col gap-4 p-5' }"
      >
        <h2 class="txt-h5 text-neutral-text">Component behavior</h2>
        <ul class="flex flex-col gap-3 txt-base text-neutral-text-subtle">
          <li>Modal overlay with focus containment and Escape dismissal.</li>
          <li>Return focus to the invoking control after dismissal.</li>
          <li>Semantic title and description announced by assistive technology.</li>
        </ul>
        <UIDialog
          title="Search projects"
          description="Search the projects available in this workspace."
          :initial-focus-el="getSearchInput"
          size="sm"
        >
          <template #trigger>
            <UIButton type="button" variant="subtle" intent="neutral">Search projects</UIButton>
          </template>
          <template #default>
            <UIFormInput
              id="project-search"
              ref="searchInput"
              v-model="projectSearch"
              label="Project name"
              aria-label="Project name"
              placeholder="Try Atlas"
            />
          </template>
        </UIDialog>
        <div class="flex flex-wrap items-center gap-2">
          <UIDialog
            title="Focus destination"
            description="The focus target is outside the dialog."
            :final-focus-el="getFinalFocusButton"
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" intent="neutral"
                >Open focus example</UIButton
              ></template
            >
            <template #default
              ><p class="txt-base text-neutral-text">
                Close this dialog and focus returns to the designated action.
              </p></template
            >
          </UIDialog>
          <UIButton
            ref="finalFocusButton"
            type="button"
            variant="subtle"
            intent="neutral"
            text="Focus destination"
          />
        </div>
      </UICardBase>
    </section>

    <section class="flex flex-col gap-4 border-t border-neutral-border pt-6">
      <div>
        <h2 class="txt-h4 text-neutral-text">Intent and size</h2>
        <p class="txt-base text-neutral-text-subtle">
          Semantic surfaces and responsive max-widths adapt to the selected variant.
        </p>
      </div>
      <div class="grid gap-5 md:grid-cols-2">
        <div class="flex flex-wrap gap-2">
          <UIDialog
            v-for="intent in intents"
            :key="intent"
            :intent
            :title="`${intent} intent`"
            description="Intent changes the semantic surface and title colors."
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" :intent>{{ intent }}</UIButton></template
            >
            <template #default
              ><p class="txt-base text-neutral-text">
                The dialog remains readable in both light and dark themes.
              </p></template
            >
          </UIDialog>
        </div>
        <div class="flex flex-wrap gap-2">
          <UIDialog
            v-for="size in sizes"
            :key="size"
            :size
            :title="`Size: ${size}`"
            description="Content width follows the selected size."
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" intent="neutral">{{
                size
              }}</UIButton></template
            >
            <template #default
              ><p class="txt-base text-neutral-text">
                On narrow screens the dialog is constrained to the viewport with consistent gutters.
              </p></template
            >
          </UIDialog>
        </div>
      </div>
    </section>

    <section class="grid gap-8 border-t border-neutral-border pt-6 lg:grid-cols-2">
      <div class="flex flex-col gap-3">
        <h2 class="txt-h4 text-neutral-text">Scroll behavior</h2>
        <p class="txt-base text-neutral-text-subtle">
          Choose a fixed body region or let the dialog flow with the page.
        </p>
        <div class="flex flex-wrap gap-2">
          <UIDialog
            title="Project activity"
            description="The body scrolls while the header and actions stay in place."
            scroll-behavior="inside"
            size="sm"
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" intent="neutral"
                >Scroll inside</UIButton
              ></template
            >
            <template #default
              ><ol class="flex flex-col gap-3">
                <li
                  v-for="item in 12"
                  :key="item"
                  class="border-b border-neutral-border pb-3 txt-base text-neutral-text"
                >
                  Update {{ item }} — project milestones and member activity.
                </li>
              </ol></template
            >
          </UIDialog>
          <UIDialog
            title="Review request"
            description="The positioner scrolls for long forms."
            scroll-behavior="outside"
            size="sm"
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" intent="neutral"
                >Scroll outside</UIButton
              ></template
            >
            <template #default
              ><div class="flex flex-col gap-3">
                <UIFormInput
                  v-for="item in 8"
                  :key="item"
                  :id="`review-field-${item}`"
                  :label="`Review field ${item}`"
                  :aria-label="`Review field ${item}`"
                /></div
            ></template>
          </UIDialog>
        </div>
      </div>
      <div class="flex flex-col gap-3">
        <h2 class="txt-h4 text-neutral-text">Controlled and trigger context</h2>
        <p class="txt-base text-neutral-text-subtle">
          Use v-model for parent-owned state, multiple trigger values for contextual content, or
          Ark's RootProvider.
        </p>
        <div class="flex flex-wrap gap-2">
          <UIButton type="button" variant="subtle" intent="neutral" @click="controlledOpen = true"
            >Open controlled dialog</UIButton
          >
          <UIButton
            type="button"
            variant="subtle"
            intent="neutral"
            @click="providerDialog.setOpen(true)"
            >Open provider dialog</UIButton
          >
        </div>
        <p class="txt-caption text-neutral-text-subtle">
          Controlled state: {{ controlledOpen ? 'open' : 'closed' }}
        </p>
        <UIDialog
          v-model:open="controlledOpen"
          :hide-trigger="true"
          title="Controlled dialog"
          description="The page owns this dialog's open state."
        >
          <template #default
            ><p class="txt-base text-neutral-text">
              This dialog can be closed from its footer or the parent controls.
            </p></template
          >
          <template #footer="{ dialog }"
            ><div class="flex justify-end">
              <UIButton type="button" intent="primary" @click="dialog.setOpen(false)"
                >Close</UIButton
              >
            </div></template
          >
        </UIDialog>
        <UIDialog
          :value="providerDialog"
          :hide-trigger="true"
          title="Provider dialog"
          description="This instance is controlled through useDialog()."
        >
          <template #default
            ><p class="txt-base text-neutral-text">
              The Ark RootProvider keeps its own state owner.
            </p></template
          >
          <template #footer="{ dialog }"
            ><div class="flex justify-end">
              <UIButton type="button" intent="primary" @click="dialog.setOpen(false)"
                >Close</UIButton
              >
            </div></template
          >
        </UIDialog>
        <UIDialog
          :trigger-value="activeProduct"
          title="Product details"
          description="The selected action determines the dialog content."
          @trigger-value-change="activeProduct = $event.value"
        >
          <template #triggers="{ trigger: Trigger }">
            <div class="flex flex-wrap gap-2">
              <component
                :is="Trigger"
                v-for="product in Object.keys(products)"
                :key="product"
                :value="product"
                as-child
                ><UIButton type="button" class="capitalize" variant="subtle" intent="neutral">{{
                  product
                }}</UIButton></component
              >
            </div>
          </template>
          <template #default>
            <div v-if="activeProduct" class="flex flex-col gap-2">
              <h3 class="txt-h5 text-neutral-text">
                {{ products[activeProduct as keyof typeof products].name }}
              </h3>
              <p class="txt-label text-primary-text">
                {{ products[activeProduct as keyof typeof products].price }}
              </p>
              <p class="txt-base text-neutral-text">
                {{ products[activeProduct as keyof typeof products].description }}
              </p>
            </div>
          </template>
        </UIDialog>
      </div>
    </section>
    <section class="grid gap-6 border-t border-neutral-border pt-6 md:grid-cols-2">
      <div class="flex flex-col gap-3">
        <h2 class="txt-h4 text-neutral-text">Non-modal panel</h2>
        <p class="txt-base text-neutral-text-subtle">
          Use a non-modal dialog when the surrounding workspace should remain interactive.
        </p>
        <UIDialog
          title="Quick note"
          description="This panel does not trap focus or prevent page interaction."
          :modal="false"
          size="sm"
        >
          <template #trigger>
            <UIButton type="button" variant="subtle" intent="neutral">Open quick note</UIButton>
          </template>
          <template #default
            ><p class="txt-base text-neutral-text">
              You can still interact with the workspace behind this panel.
            </p></template
          >
        </UIDialog>
      </div>
      <div class="flex flex-col gap-3">
        <h2 class="txt-h4 text-neutral-text">Nested decision</h2>
        <p class="txt-base text-neutral-text-subtle">
          Nested dialogs stack above the current task and return focus to their parent.
        </p>
        <UIDialog
          title="Project actions"
          description="Choose an action for this project."
          size="sm"
        >
          <template #trigger>
            <UIButton type="button" variant="subtle" intent="neutral"
              >Open project actions</UIButton
            >
          </template>
          <template #default>
            <p class="mb-3 txt-base text-neutral-text">
              Archive the project or review its details.
            </p>
            <UIDialog
              title="Archive project?"
              description="This action can be reversed by a workspace owner."
              intent="accent"
              size="sm"
              role="alertdialog"
              :close-on-interact-outside="false"
            >
              <template #trigger>
                <UIButton type="button" variant="subtle" intent="accent">Archive project</UIButton>
              </template>
              <template #default
                ><p class="txt-base text-neutral-text">
                  Project members will lose access until it is restored.
                </p></template
              >
              <template #footer="{ dialog }">
                <div class="flex justify-end gap-2">
                  <UIButton
                    type="button"
                    variant="subtle"
                    intent="neutral"
                    @click="dialog.setOpen(false)"
                    >Cancel</UIButton
                  >
                  <UIButton type="button" intent="accent" @click="dialog.setOpen(false)"
                    >Archive</UIButton
                  >
                </div>
              </template>
            </UIDialog>
          </template>
        </UIDialog>
      </div>
    </section>
  </main>
</template>
