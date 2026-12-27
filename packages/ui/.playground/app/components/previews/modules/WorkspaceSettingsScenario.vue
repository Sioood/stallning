<script setup lang="ts">
interface WorkspaceSettings {
  workspaceName: string
  workspaceUrl: string
  ownerName: string
  ownerEmail: string
  description: string
  emailUpdates: boolean
  inviteLinks: boolean
  requireSso: boolean
}

const savedSettings = reactive<WorkspaceSettings>({
  description: 'A shared space for product, design, and engineering.',
  emailUpdates: true,
  inviteLinks: true,
  ownerEmail: 'camille@northstar.studio',
  ownerName: 'Camille Laurent',
  requireSso: false,
  workspaceName: 'Northstar Studio',
  workspaceUrl: 'northstar.stallning.dev',
})

const settings = reactive<WorkspaceSettings>({ ...savedSettings })
const saveMessage = ref('All changes are saved.')
const isDirty = computed(() =>
  Object.keys(settings).some((key) => {
    const field = key as keyof WorkspaceSettings
    return settings[field] !== savedSettings[field]
  }),
)

const statusLabel = computed(() => (isDirty.value ? 'Unsaved changes' : 'Saved'))
const statusIntent = computed(() => (isDirty.value ? 'warning' : 'success'))

function saveSettings() {
  Object.assign(savedSettings, settings)
  saveMessage.value = 'Workspace settings saved.'
}

function resetSettings() {
  Object.assign(settings, savedSettings)
  saveMessage.value = 'Changes discarded.'
}
</script>

<template>
  <main class="mx-auto flex w-full max-w-5xl flex-col gap-6">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div class="flex min-w-0 items-center gap-4">
        <UIAvatar
          :name="settings.workspaceName"
          letters-only
          size="lg"
          class="shrink-0"
          aria-label="Workspace avatar"
        />
        <div class="min-w-0">
          <p class="txt-caption text-neutral-text-subtle">Workspace settings</p>
          <h1 class="txt-heading-sm truncate text-neutral-text">{{ settings.workspaceName }}</h1>
        </div>
      </div>
      <UIBadge
        :intent="statusIntent"
        :label="statusLabel"
        size="sm"
        class="self-start sm:self-auto"
      />
    </header>

    <form class="flex flex-col gap-5" @submit.prevent="saveSettings">
      <section
        aria-labelledby="workspace-details-heading"
        class="flex flex-col gap-5 rounded-xl border border-neutral-border-subtle bg-neutral-bg p-4 sm:p-6"
      >
        <div>
          <h2 id="workspace-details-heading" class="txt-label text-neutral-text">
            Workspace details
          </h2>
          <p class="txt-caption mt-1 text-neutral-text-subtle">
            Update your workspace identity and the information members see.
          </p>
        </div>

        <div class="grid min-w-0 gap-4 sm:grid-cols-2">
          <UIFormInput v-model="settings.workspaceName" label="Workspace name" />
          <UIFormInput v-model="settings.workspaceUrl" label="Workspace URL" />
        </div>
        <UIFormTextarea v-model="settings.description" label="Description" :rows="3" />

        <div
          class="flex min-w-0 items-center gap-3 rounded-lg border border-neutral-border-subtle p-3"
        >
          <UIAvatar :name="settings.ownerName" letters-only size="md" class="shrink-0" />
          <div class="min-w-0 flex-1">
            <p class="txt-label truncate text-neutral-text">{{ settings.ownerName }}</p>
            <p class="txt-caption truncate text-neutral-text-subtle">{{ settings.ownerEmail }}</p>
          </div>
          <UIBadge intent="neutral" label="Owner" size="sm" />
        </div>
      </section>

      <section
        aria-labelledby="notifications-heading"
        class="flex flex-col gap-4 rounded-xl border border-neutral-border-subtle bg-neutral-bg p-4 sm:p-6"
      >
        <div>
          <h2 id="notifications-heading" class="txt-label text-neutral-text">Notifications</h2>
          <p class="txt-caption mt-1 text-neutral-text-subtle">
            Choose which workspace updates arrive in your inbox.
          </p>
        </div>
        <UISwitch
          v-model="settings.emailUpdates"
          label="Email activity summaries"
          :ui="{ root: 'w-full flex-row-reverse justify-between' }"
        />
        <UIDivider />
        <UISwitch
          v-model="settings.inviteLinks"
          label="Allow members to invite teammates"
          :ui="{ root: 'w-full flex-row-reverse justify-between' }"
        />
        <UISwitch
          v-model="settings.requireSso"
          label="Require single sign-on"
          :ui="{ root: 'w-full flex-row-reverse justify-between' }"
        />
      </section>

      <footer
        class="flex flex-col gap-3 rounded-xl border border-neutral-border-subtle bg-neutral-bg p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
      >
        <p role="status" aria-live="polite" class="txt-caption text-neutral-text-subtle">
          {{ saveMessage }}
        </p>
        <div class="flex flex-col-reverse gap-2 sm:flex-row">
          <UIButton
            type="button"
            intent="neutral"
            variant="subtle"
            text="Reset changes"
            :disabled="!isDirty"
            @click="resetSettings"
          />
          <UIButton type="submit" intent="primary" text="Save changes" :disabled="!isDirty" />
        </div>
      </footer>
    </form>
  </main>
</template>
