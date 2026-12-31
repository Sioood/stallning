<script setup lang="ts">
import { useTour } from '@ark-ui/vue/tour'
import { computed, shallowRef } from 'vue'

import UIAccordion from '~ui/app/components/Accordion/index.vue'
import UIAccordionItem from '~ui/app/components/Accordion/Item.vue'
import UIAccordionItemContent from '~ui/app/components/Accordion/ItemContent.vue'
import UIAccordionItemTrigger from '~ui/app/components/Accordion/ItemTrigger.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIChip from '~ui/app/components/Chip.vue'
import UIDrawer from '~ui/app/components/Drawer/index.vue'
import UIFormCheckbox from '~ui/app/components/Form/Checkbox.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UILink from '~ui/app/components/Link.vue'
import UIProgress from '~ui/app/components/Progress/index.vue'
import UISwitch from '~ui/app/components/Switch.vue'
import UITour from '~ui/app/components/Tour/index.vue'

interface Notice {
  id: string
  title: string
  detail: string
  unread: boolean
}
interface ChecklistItem {
  id: string
  label: string
  done: boolean
}

const notices = shallowRef<Notice[]>([
  {
    detail: 'The launch brief is ready for your feedback.',
    id: 'review',
    title: 'Review ready',
    unread: true,
  },
  {
    detail: 'Mina accepted your workspace invitation.',
    id: 'invite',
    title: 'New teammate',
    unread: true,
  },
  {
    detail: 'Your project files are up to date.',
    id: 'sync',
    title: 'Files synced',
    unread: false,
  },
])
const unreadCount = computed(() => notices.value.filter((notice) => notice.unread).length)
const checklist = shallowRef<ChecklistItem[]>([
  { done: true, id: 'profile', label: 'Add your profile details' },
  { done: false, id: 'invite', label: 'Invite a teammate' },
  { done: false, id: 'project', label: 'Create your first project' },
])
const tags = shallowRef(['Research', 'Launch', 'Design'])
const tagDraft = shallowRef('')
const settingsOpen = shallowRef(false)
const compactMode = shallowRef(false)
const emailUpdates = shallowRef(true)
const announcement = shallowRef('')
const completedCount = computed(() => checklist.value.filter((item) => item.done).length)
const progress = computed(() => Math.round((completedCount.value / checklist.value.length) * 100))
const progressTranslations = { value: () => 'Onboarding progress' }
const productTour = useTour({
  steps: [
    {
      actions: [
        { action: 'next', label: 'Next step' },
        { action: 'dismiss', label: 'Skip tour' },
      ],
      description: 'Use the navigation to jump between help, files, and updates.',
      id: 'workspace',
      title: 'Your workspace, at a glance',
      type: 'dialog',
    },
    {
      actions: [
        { action: 'prev', label: 'Previous step' },
        { action: 'next', label: 'Next step' },
        { action: 'dismiss', label: 'Skip tour' },
      ],
      description: 'Invite collaborators and keep important updates close by.',
      id: 'team',
      title: 'Keep your team in sync',
      type: 'dialog',
    },
    {
      actions: [
        { action: 'prev', label: 'Previous step' },
        { action: 'dismiss', label: 'Finish tour' },
      ],
      description: 'Your projects, people, and preferences are all in one place.',
      id: 'ready',
      title: 'You are ready to go',
      type: 'dialog',
    },
  ],
})

function markRead(id: string) {
  notices.value = notices.value.map((notice) =>
    notice.id === id ? { ...notice, unread: false } : notice,
  )
  announcement.value = 'Notification marked as read.'
}
function toggleChecklist(item: ChecklistItem) {
  checklist.value = checklist.value.map((entry) =>
    entry.id === item.id ? { ...entry, done: !entry.done } : entry,
  )
}
function addTag() {
  const value = tagDraft.value.trim()
  if (!value || tags.value.some((tag) => tag.toLocaleLowerCase() === value.toLocaleLowerCase())) {
    return
  }
  tags.value = [...tags.value, value]
  tagDraft.value = ''
  announcement.value = `${value} tag added.`
}
function removeTag(tag: string) {
  tags.value = tags.value.filter((item) => item !== tag)
  announcement.value = `${tag} tag removed.`
}
function startTour() {
  productTour.value.start()
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="page-title">
    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <header class="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="txt-overline mb-2 text-neutral-text-muted">
            NORTHSTAR STUDIO · COMPONENT GALLERY
          </p>
          <h1 id="page-title" class="txt-h3">Navigation &amp; feedback</h1>
          <p class="mt-2 max-w-2xl txt-caption text-neutral-text-subtle">
            Small moments that help a team find its way, stay informed, and keep moving.
          </p>
        </div>
        <UIButton type="button" intent="primary" size="md" @click="startTour">
          Start product tour
        </UIButton>
      </header>

      <UICardBase
        intent="neutral"
        variant="subtle"
        size="sm"
        class="mb-6"
        :ui="{ body: 'flex gap-2 overflow-x-auto p-2' }"
      >
        <nav aria-label="Workspace navigation" class="flex gap-2">
          <UILink
            to="#faq"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'shrink-0 rounded-md px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:no-underline',
            }"
            >Help</UILink
          >
          <UILink
            to="#documents"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'shrink-0 rounded-md px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:no-underline',
            }"
            >Documents</UILink
          >
          <UILink
            to="#updates"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'flex shrink-0 items-center rounded-md px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:no-underline',
            }"
          >
            Updates
            <UIBadge
              :label="String(unreadCount)"
              intent="primary"
              size="sm"
              variant="subtle"
              :ui="{ root: 'ml-1 min-h-0 gap-0 px-1.5 py-0.5' }"
            />
            <span class="sr-only"> unread</span>
          </UILink>
        </nav>
        <UIButton
          type="button"
          intent="neutral"
          variant="subtle"
          size="sm"
          class="ml-auto shrink-0"
          @click="settingsOpen = true"
          >Quick settings</UIButton
        >
        <UIDrawer
          v-model:open="settingsOpen"
          title="Quick settings"
          description="Workspace preferences apply immediately."
          swipe-direction="end"
          size="md"
          hide-trigger
          :show-close-trigger="false"
        >
          <div class="mt-6 divide-y divide-neutral-border">
            <div class="flex min-h-16 flex-col justify-center gap-1 py-3">
              <UISwitch
                v-model="compactMode"
                label="Compact layout"
                intent="primary"
                :ui="{
                  label: 'text-neutral-text',
                  root: 'w-full flex-row-reverse justify-between',
                }"
              />
              <p class="m-0 txt-caption text-neutral-text-subtle">Use tighter spacing in lists</p>
            </div>
            <div class="flex min-h-16 flex-col justify-center gap-1 py-3">
              <UISwitch
                v-model="emailUpdates"
                label="Email updates"
                intent="primary"
                :ui="{
                  label: 'text-neutral-text',
                  root: 'w-full flex-row-reverse justify-between',
                }"
              />
              <p class="m-0 txt-caption text-neutral-text-subtle">A weekly workspace digest</p>
            </div>
          </div>
          <template #footer>
            <div class="flex w-full items-center justify-between gap-3">
              <p class="txt-caption text-neutral-text-subtle">
                Changes apply immediately to this preview.
              </p>
              <UIButton
                type="button"
                intent="neutral"
                variant="subtle"
                size="sm"
                @click="settingsOpen = false"
                >Close settings</UIButton
              >
            </div>
          </template>
        </UIDrawer>
      </UICardBase>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <UICardBase id="faq" intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4 flex items-start justify-between gap-3">
            <div>
              <p class="txt-overline text-neutral-text-muted">HELP CENTER</p>
              <h2 class="mt-1 txt-h5">Frequently asked</h2>
            </div>
            <span
              aria-hidden="true"
              class="grid size-9 place-items-center rounded-full bg-primary-surface-subtle text-primary-text"
            >
              <Icon name="tabler:help" class="size-4" />
            </span>
          </div>
          <UIAccordion :multiple="true" :collapsible="true" :default-value="['sharing']">
            <UIAccordionItem value="sharing">
              <UIAccordionItemTrigger class="w-full text-left txt-label"
                >How do I share a project?</UIAccordionItemTrigger
              >
              <UIAccordionItemContent
                ><p class="pt-2 txt-caption text-neutral-text-subtle">
                  Open project access, add a teammate by email, then choose their role.
                </p></UIAccordionItemContent
              >
            </UIAccordionItem>
            <UIAccordionItem value="billing">
              <UIAccordionItemTrigger class="w-full text-left txt-label"
                >Can I change my plan later?</UIAccordionItemTrigger
              >
              <UIAccordionItemContent
                ><p class="pt-2 txt-caption text-neutral-text-subtle">
                  Yes. Workspace admins can update a plan in billing settings at any time.
                </p></UIAccordionItemContent
              >
            </UIAccordionItem>
          </UIAccordion>
        </UICardBase>

        <UICardBase id="documents" intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4 flex items-start justify-between gap-3">
            <div>
              <p class="txt-overline text-neutral-text-muted">RECENT FILE</p>
              <h2 class="mt-1 txt-h5">Launch brief.pdf</h2>
            </div>
            <UIBadge intent="primary" label="Shared" size="sm" variant="subtle" />
          </div>
          <p class="txt-caption text-neutral-text-subtle">Updated today by Mina Chen · 2.4 MB</p>
          <div class="mt-5 grid grid-cols-2 gap-2">
            <UIButton
              type="button"
              intent="primary"
              size="sm"
              @click="announcement = 'Launch brief opened.'"
              >Open file</UIButton
            >
            <UIButton
              type="button"
              intent="neutral"
              variant="subtle"
              size="sm"
              @click="announcement = 'Share link copied.'"
              >Copy link</UIButton
            >
            <UIButton
              type="button"
              intent="neutral"
              variant="subtle"
              size="sm"
              @click="announcement = 'Download started.'"
              >Download</UIButton
            >
            <UIButton
              type="button"
              intent="neutral"
              variant="subtle"
              size="sm"
              @click="announcement = 'More document actions.'"
              >More actions</UIButton
            >
          </div>
        </UICardBase>

        <UICardBase id="updates" intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <p class="txt-overline text-neutral-text-muted">INBOX</p>
              <h2 class="mt-1 txt-h5">Notifications</h2>
            </div>
            <UIBadge intent="accent" :label="`${unreadCount} new`" size="sm" variant="subtle" />
          </div>
          <ul class="divide-y divide-neutral-border">
            <li v-for="notice in notices" :key="notice.id" class="flex items-start gap-3 py-3">
              <span
                class="mt-1 size-2 shrink-0 rounded-full"
                :class="notice.unread ? 'bg-primary-fill' : 'bg-neutral-border'"
                aria-hidden="true"
              ></span>
              <div class="min-w-0 flex-1">
                <p class="txt-label">
                  <span v-if="notice.unread" class="sr-only">Unread: </span>{{ notice.title }}
                </p>
                <p class="mt-1 txt-caption text-neutral-text-subtle">{{ notice.detail }}</p>
              </div>
              <UIButton
                v-if="notice.unread"
                type="button"
                size="sm"
                variant="ghost"
                intent="primary"
                class="shrink-0"
                :aria-label="`Mark ${notice.title} as read`"
                @click="markRead(notice.id)"
                >Read</UIButton
              >
            </li>
          </ul>
          <p class="mt-2 txt-mono-caption text-neutral-text-muted">{{ unreadCount }} unread</p>
        </UICardBase>

        <UICardBase intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <p class="txt-overline text-neutral-text-muted">GETTING STARTED</p>
              <h2 class="mt-1 txt-h5">Your first steps</h2>
            </div>
            <span class="txt-mono-caption text-neutral-text-muted"
              >{{ completedCount }}/{{ checklist.length }}</span
            >
          </div>
          <UIProgress
            :model-value="progress"
            :translations="progressTranslations"
            intent="primary"
            size="sm"
            :ui="{ root: 'mb-4 grid-cols-1', valueText: 'sr-only' }"
          />
          <ul class="space-y-2">
            <li v-for="item in checklist" :key="item.id">
              <UIFormCheckbox
                :model-value="item.done"
                :label="item.label"
                size="sm"
                :ui="{
                  label: item.done ? 'line-through text-neutral-text-muted' : 'text-neutral-text',
                  root: 'flex min-h-11 w-full gap-3 rounded-md px-2 hover:bg-neutral-surface-subtle',
                }"
                @update:model-value="toggleChecklist(item)"
              />
            </li>
          </ul>
        </UICardBase>

        <UICardBase intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4">
            <p class="txt-overline text-neutral-text-muted">PROJECT LABELS</p>
            <h2 class="mt-1 txt-h5">Edit tags</h2>
          </div>
          <ul aria-label="Current tags" class="mb-4 flex flex-wrap gap-2">
            <li v-for="tag in tags" :key="tag">
              <UIChip
                :label="tag"
                intent="neutral"
                size="sm"
                action-icon="tabler:x"
                :on-click="() => removeTag(tag)"
                :ui="{ root: 'shrink-0' }"
              />
            </li>
          </ul>
          <form class="flex gap-2" @submit.prevent="addTag">
            <UIFormInput
              id="new-tag"
              v-model="tagDraft"
              label="New tag"
              aria-label="New tag"
              placeholder="Add a tag"
              :ui="{ label: 'sr-only', root: 'min-w-0 flex-1' }"
            />
            <UIButton type="submit" intent="primary" variant="subtle" size="sm">Add</UIButton>
          </form>
        </UICardBase>

        <UICardBase intent="primary" variant="subtle" size="md" class="min-w-0">
          <p class="txt-overline text-primary-text">A QUICK WALKTHROUGH</p>
          <h2 class="mt-2 txt-h5">Make this space yours</h2>
          <p class="mt-2 txt-caption text-neutral-text-subtle">
            A guided tour highlights the essentials without leaving your workspace.
          </p>
          <div class="mt-5 flex items-center justify-between gap-3">
            <span class="txt-mono-caption text-neutral-text-muted">3 short steps · about 1 min</span
            ><UIButton type="button" intent="primary" size="sm" @click="startTour"
              >Take the tour</UIButton
            >
          </div>
        </UICardBase>
      </div>
    </div>

    <UITour :tour="productTour" intent="primary" size="md" show-progress-bar />
    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
  </main>
</template>
