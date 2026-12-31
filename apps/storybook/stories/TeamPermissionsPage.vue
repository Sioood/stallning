<script setup lang="ts">
import { computed, nextTick, shallowRef, useTemplateRef } from 'vue'

import UIAvatar from '~ui/app/components/Avatar/index.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormInput, { type UIFormInputExpose } from '~ui/app/components/Form/Input.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import UILink from '~ui/app/components/Link.vue'
import UITable from '~ui/app/components/Table/index.vue'
import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

type MemberTone = 'violet' | 'blue' | 'rose' | 'amber' | 'green'
type AvatarIntent = 'neutral' | 'primary' | 'secondary' | 'accent'

interface Member {
  email: string
  name: string
  role: 'Admin' | 'Editor' | 'Viewer'
  status: 'Actif' | 'Invitation en attente'
  tone: MemberTone
}

const avatarIntentByTone: Record<MemberTone, AvatarIntent> = {
  amber: 'neutral',
  blue: 'secondary',
  green: 'primary',
  rose: 'accent',
  violet: 'primary',
}
const members = shallowRef<Member[]>([
  {
    email: 'amelie.martin@signalatelier.fr',
    name: 'Amélie Martin',
    role: 'Admin',
    status: 'Actif',
    tone: 'violet',
  },
  {
    email: 'nicolas.bernard@signalatelier.fr',
    name: 'Nicolas Bernard',
    role: 'Editor',
    status: 'Actif',
    tone: 'blue',
  },
  {
    email: 'ines.dupont@signalatelier.fr',
    name: 'Inès Dupont',
    role: 'Viewer',
    status: 'Actif',
    tone: 'rose',
  },
  {
    email: 'thomas.leroy@signalatelier.fr',
    name: 'Thomas Leroy',
    role: 'Editor',
    status: 'Invitation en attente',
    tone: 'amber',
  },
])
const memberColumns: UITableColumn<Member>[] = [
  {
    accessorKey: 'name',
    header: 'Membre',
  },
  {
    accessorKey: 'role',
    header: 'Rôle',
  },
  {
    accessorKey: 'status',
    header: 'Statut',
  },
]
const roleCards = [
  { description: 'Accès complet aux paramètres, membres et données.', mark: 'A', name: 'Admin' },
  {
    description: 'Peut gérer les projets, tableaux et intégrations.',
    mark: 'E',
    name: 'Editor',
  },
  {
    description: 'Peut consulter les données et rapports partagés.',
    mark: 'V',
    name: 'Viewer',
  },
] as const
const inviteEmail = shallowRef('')
const inviteInput = useTemplateRef<UIFormInputExpose>('inviteInput')
const announcement = shallowRef('')
const activeCount = computed(
  () => members.value.filter((member) => member.status === 'Actif').length,
)
const pendingCount = computed(() => members.value.length - activeCount.value)

function focusInvite() {
  inviteInput.value?.focus()
}

function changeRole(member: Member, [role]: string[]) {
  if (role !== 'Admin' && role !== 'Editor' && role !== 'Viewer') {
    return
  }
  members.value = members.value.map((current) =>
    current.email === member.email ? { ...current, role } : current,
  )
  announcement.value = `Rôle de ${member.name} modifié : ${role}`
  void nextTick(() => {
    document.getElementById(`select:role-${member.email}:trigger`)?.focus()
  })
}
function currentRole(email: string) {
  return members.value.find((member) => member.email === email)?.role
}

function inviteMember() {
  const email = inviteEmail.value.trim()
  if (
    !email ||
    members.value.some((member) => member.email.toLocaleLowerCase() === email.toLocaleLowerCase())
  ) {
    return
  }
  const name =
    email
      .split('@')[0]
      ?.replace(/[._-]/g, ' ')
      .replace(/\b\w/g, (letter) => letter.toLocaleUpperCase()) ?? email
  members.value = [
    ...members.value,
    {
      email,
      name,
      role: 'Viewer',
      status: 'Invitation en attente',
      tone: 'green',
    },
  ]
  inviteEmail.value = ''
  announcement.value = `Invitation envoyée à ${email}`
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text">
    <header
      class="flex h-14 items-center justify-between gap-4 border-b border-neutral-border-subtle px-4 sm:px-8"
    >
      <UILink
        to="#team"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'flex w-fit items-center gap-2 txt-label font-semibold text-neutral-text no-underline hover:no-underline',
        }"
      >
        <span
          class="grid size-8 place-items-center border border-current font-mono txt-caption"
          aria-hidden="true"
          >S/</span
        >
        signal atelier
      </UILink>
      <span class="hidden txt-caption text-neutral-text-subtle sm:inline">
        Workspace / <b class="font-medium text-neutral-text">Équipe</b>
      </span>
      <UIAvatar
        name="Amélie Martin"
        letters-only
        size="sm"
        intent="primary"
        role="img"
        aria-label="Profil d’Amélie Martin"
      />
    </header>
    <div
      class="mx-auto grid max-w-6xl grid-cols-1 gap-7 px-4 py-6 sm:px-8 sm:py-9 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12"
    >
      <aside
        class="min-w-0 border-b border-neutral-border-subtle pb-4 lg:border-b-0 lg:border-r lg:pr-5 lg:pb-0"
      >
        <p class="mb-3 txt-overline text-neutral-text-subtle">Espace de travail</p>
        <nav
          class="flex flex-wrap gap-1 lg:flex-col lg:flex-nowrap"
          aria-label="Paramètres du workspace"
        >
          <UILink
            to="#general"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'block whitespace-nowrap rounded-xs border border-transparent px-3 py-2.5 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface hover:text-neutral-text hover:no-underline lg:w-full',
            }"
            >Général</UILink
          >
          <UILink
            to="#members"
            intent="neutral"
            variant="ghost"
            aria-current="page"
            :ui="{
              root: 'block whitespace-nowrap rounded-xs border border-neutral-border bg-neutral-surface px-3 py-2.5 txt-caption font-medium text-neutral-text no-underline hover:no-underline forced-colors:border-current lg:w-full',
            }"
            >Membres & rôles</UILink
          >
          <UILink
            to="#security"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'block whitespace-nowrap rounded-xs border border-transparent px-3 py-2.5 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface hover:text-neutral-text hover:no-underline lg:w-full',
            }"
            >Sécurité</UILink
          >
          <UILink
            to="#billing"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'block whitespace-nowrap rounded-xs border border-transparent px-3 py-2.5 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface hover:text-neutral-text hover:no-underline lg:w-full',
            }"
            >Facturation</UILink
          >
        </nav>
        <div
          class="mt-8 hidden border-t border-neutral-border-subtle pt-4 txt-caption leading-5 text-neutral-text-subtle lg:block"
        >
          Forfait
          <b class="block font-semibold text-neutral-text">Équipe · 12 sièges</b>
        </div>
      </aside>
      <section id="team" class="min-w-0" aria-labelledby="page-title">
        <div
          class="mb-7 flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between"
        >
          <div class="min-w-0">
            <p class="txt-overline mb-2 text-neutral-text-subtle">Paramètres du workspace</p>
            <h1 id="page-title" class="txt-h3 text-neutral-text">Membres & rôles</h1>
            <p class="mt-2 max-w-2xl txt-label text-neutral-text-subtle">
              Gérez l’accès de votre équipe et les autorisations du workspace.
            </p>
          </div>
          <UIButton class="shrink-0" type="button" leading-icon="tabler:plus" @click="focusInvite"
            >Inviter un membre</UIButton
          >
        </div>
        <div class="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <UICardBase
            intent="neutral"
            variant="default"
            size="md"
            :ui="{ body: 'flex flex-col gap-2' }"
          >
            <span class="txt-overline text-neutral-text-subtle">Membres actifs</span>
            <strong class="txt-h4 text-neutral-text"
              >{{ activeCount
              }}<small class="txt-label font-normal text-neutral-text-subtle"> / 12</small></strong
            >
          </UICardBase>
          <UICardBase
            intent="neutral"
            variant="default"
            size="md"
            :ui="{ body: 'flex flex-col gap-2' }"
          >
            <span class="txt-overline text-neutral-text-subtle">Invitations en attente</span>
            <strong class="txt-h4 text-neutral-text">{{ pendingCount }}</strong>
          </UICardBase>
          <UICardBase
            intent="neutral"
            variant="default"
            size="md"
            :ui="{ body: 'flex flex-col gap-2' }"
          >
            <span class="txt-overline text-neutral-text-subtle">Rôle par défaut</span>
            <strong class="txt-h6 font-semibold text-neutral-text">Viewer</strong>
          </UICardBase>
        </div>
        <section id="members" aria-labelledby="members-title">
          <UICardBase
            intent="neutral"
            variant="default"
            size="md"
            :ui="{ root: 'overflow-hidden', body: 'p-0' }"
          >
            <div
              class="flex flex-col items-start gap-3 border-b border-neutral-border-subtle px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
            >
              <div>
                <h2 id="members-title" class="txt-h6 text-neutral-text">Membres du workspace</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Les rôles déterminent les actions autorisées.
                </p>
              </div>
              <UIBadge
                :label="`${members.length} membres`"
                intent="neutral"
                variant="subtle"
                size="sm"
              />
            </div>
            <UITable
              :data="members"
              :columns="memberColumns"
              empty="Aucun membre dans cet espace."
              :ui="{
                table: 'w-full',
                th: 'px-4 py-3 text-left txt-overline text-neutral-text-subtle sm:px-5',
                td: 'border-t border-neutral-border-subtle px-4 py-4 align-middle sm:px-5',
              }"
              :get-row-id="(member: Member) => member.email"
            >
              <template #name-cell="{ row }">
                <div class="flex min-w-0 items-center gap-3">
                  <UIAvatar
                    :name="row.original.name"
                    letters-only
                    size="sm"
                    :intent="avatarIntentByTone[row.original.tone]"
                    aria-hidden="true"
                  />
                  <div class="min-w-0">
                    <p class="truncate txt-label font-semibold text-neutral-text">
                      {{ row.original.name }}
                    </p>
                    <p class="mt-0.5 truncate txt-caption text-neutral-text-subtle">
                      {{ row.original.email }}
                    </p>
                  </div>
                </div>
              </template>
              <template #role-cell="{ row }">
                <div class="flex flex-col gap-2">
                  <label
                    :id="`role-${row.original.email}-label`"
                    class="txt-caption text-neutral-text-subtle"
                    :for="`select:role-${row.original.email}:trigger`"
                    >Rôle de {{ row.original.name }}</label
                  >
                  <UIFormSelect
                    :id="`role-${row.original.email}`"
                    :ids="{ label: `role-${row.original.email}-label` }"
                    :model-value="[currentRole(row.original.email) ?? row.original.role]"
                    :items="[
                      { label: 'Admin', value: 'Admin' },
                      { label: 'Editor', value: 'Editor' },
                      { label: 'Viewer', value: 'Viewer' },
                    ]"
                    size="sm"
                    @update:model-value="changeRole(row.original, $event)"
                  />
                </div>
              </template>
              <template #status-cell="{ row }">
                <UIBadge
                  :label="row.original.status"
                  :intent="row.original.status === 'Actif' ? 'success' : 'warning'"
                  variant="subtle"
                  size="sm"
                />
              </template>
            </UITable>
            <form
              class="flex flex-col gap-3 border-t border-neutral-border-subtle bg-neutral-surface-subtle px-4 py-4 sm:flex-row sm:items-end sm:px-5"
              @submit.prevent="inviteMember"
            >
              <label class="flex min-w-0 flex-1 flex-col gap-2 txt-label text-primary-text">
                Inviter par e-mail
                <UIFormInput
                  ref="inviteInput"
                  v-model="inviteEmail"
                  name="invite-email"
                  type="email"
                  placeholder="nom@entreprise.fr"
                  aria-required="true"
                  :ui="{ root: 'min-w-0' }"
                />
              </label>
              <UIButton class="w-full shrink-0 sm:w-auto" type="submit"
                >Envoyer l’invitation</UIButton
              >
            </form>
          </UICardBase>
        </section>
        <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <UICardBase
            v-for="role in roleCards"
            :key="role.name"
            intent="neutral"
            variant="default"
            size="md"
            :ui="{ body: 'grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 gap-y-1.5' }"
          >
            <span
              class="grid size-7 place-items-center border border-neutral-border font-mono txt-caption text-neutral-text"
              aria-hidden="true"
              >{{ role.mark }}</span
            >
            <h3 class="txt-label font-semibold text-neutral-text">{{ role.name }}</h3>
            <p class="col-span-full m-0 txt-caption text-neutral-text-subtle">
              {{ role.description }}
            </p>
          </UICardBase>
        </div>
        <p class="mt-4 txt-caption text-neutral-text-subtle">
          Les invitations expirent après 7 jours. Vous pouvez modifier les rôles à tout moment.
        </p>
      </section>
    </div>
    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
  </main>
</template>
