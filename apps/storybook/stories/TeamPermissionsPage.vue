<script setup lang="ts">
import { computed, shallowRef, useTemplateRef } from 'vue'

import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UITable from '~ui/app/components/Table/index.vue'
import UIFormInput, { type UIFormInputExpose } from '~ui/app/components/Form/Input.vue'

import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

interface Member {
  email: string
  initials: string
  name: string
  role: 'Admin' | 'Editor' | 'Viewer'
  status: 'Actif' | 'Invitation en attente'
  tone: string
}

const members = shallowRef<Member[]>([
  {
    email: 'amelie.martin@signalatelier.fr',
    initials: 'AM',
    name: 'Amélie Martin',
    role: 'Admin',
    status: 'Actif',
    tone: 'violet',
  },
  {
    email: 'nicolas.bernard@signalatelier.fr',
    initials: 'NB',
    name: 'Nicolas Bernard',
    role: 'Editor',
    status: 'Actif',
    tone: 'blue',
  },
  {
    email: 'ines.dupont@signalatelier.fr',
    initials: 'ID',
    name: 'Inès Dupont',
    role: 'Viewer',
    status: 'Actif',
    tone: 'rose',
  },
  {
    email: 'thomas.leroy@signalatelier.fr',
    initials: 'TL',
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
const tableMembers = computed(() => [...members.value])
const inviteEmail = shallowRef('')
const inviteInput = useTemplateRef<UIFormInputExpose>('inviteInput')
const announcement = shallowRef('')
const activeCount = computed(
  () => members.value.filter((member) => member.status === 'Actif').length,
)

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
      initials: name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2),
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
  <main
    class="team-page min-h-screen bg-[var(--color-primary-bg)] text-[var(--color-neutral-text)] [--line:var(--color-neutral-border)] [--wash:var(--color-primary-bg-subtle)] [--muted:var(--color-neutral-text-muted)]"
  >
    <header
      class="topbar flex h-14 items-center justify-between border-b border-[var(--line)] px-8 max-[640px]:px-4"
    >
      <a
        class="brand flex items-center gap-2 text-sm font-semibold text-[var(--color-neutral-text)] no-underline"
        href="#team"
        ><span class="grid size-8 place-items-center border border-current font-mono">S/</span>
        signal atelier</a
      >
      <span class="text-xs text-[var(--muted)]"
        >Workspace / <b class="font-medium text-[var(--color-neutral-text)]">Équipe</b></span
      >
      <span
        class="avatar grid size-8 place-items-center rounded-full bg-[var(--color-primary-fill-subtle)] text-xs font-semibold"
        >AM</span
      >
    </header>
    <div
      class="mx-auto grid max-w-[1180px] grid-cols-[220px_minmax(0,1fr)] gap-12 px-8 py-9 max-[800px]:grid-cols-1 max-[800px]:gap-7 max-[640px]:px-4 max-[640px]:py-6"
    >
      <aside class="border-r border-[var(--line)] pr-5 max-[800px]:border-0 max-[800px]:p-0">
        <p class="mb-3 text-[10px] font-bold tracking-[.13em] text-[var(--muted)]">
          ESPACE DE TRAVAIL
        </p>
        <nav
          class="flex flex-col gap-1 max-[800px]:flex-row max-[800px]:overflow-x-auto"
          aria-label="Paramètres du workspace"
        >
          <a href="#general" class="nav-item">Général</a
          ><a href="#members" aria-current="page" class="nav-item active">Membres & rôles</a
          ><a href="#security" class="nav-item">Sécurité</a
          ><a href="#billing" class="nav-item">Facturation</a>
        </nav>
        <div
          class="mt-8 border-t border-[var(--line)] pt-4 text-xs leading-5 text-[var(--muted)] max-[800px]:hidden"
        >
          Forfait
          <b class="block font-semibold text-[var(--color-neutral-text)]">Équipe · 12 sièges</b>
        </div>
      </aside>
      <section id="team" class="min-w-0" aria-labelledby="page-title">
        <div class="mb-7 flex items-start justify-between gap-4 max-[560px]:flex-col">
          <div>
            <p class="mb-2 text-xs text-[var(--muted)]">PARAMÈTRES DU WORKSPACE</p>
            <h1 id="page-title" class="m-0 text-[28px] font-semibold tracking-tight">
              Membres & rôles
            </h1>
            <p class="mt-2 text-sm text-[var(--muted)]">
              Gérez l’accès de votre équipe et les autorisations du workspace.
            </p>
          </div>
          <UIButton class="shrink-0" type="button" @click="focusInvite"
            >+ Inviter un membre</UIButton
          >
        </div>
        <div class="mb-6 grid grid-cols-3 gap-3 max-[560px]:grid-cols-1">
          <UICardBase class="stat-card"
            ><span class="stat-label">MEMBRES ACTIFS</span
            ><strong>{{ activeCount }}<small> / 12</small></strong></UICardBase
          >
          <UICardBase class="stat-card"
            ><span class="stat-label">INVITATIONS EN ATTENTE</span
            ><strong>{{
              members.filter((member) => member.status !== 'Actif').length
            }}</strong></UICardBase
          >
          <UICardBase class="stat-card"
            ><span class="stat-label">RÔLE PAR DÉFAUT</span
            ><strong class="text-base">Viewer</strong></UICardBase
          >
        </div>
        <UICardBase class="overflow-hidden p-0">
          <div
            class="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4 max-[520px]:items-start max-[520px]:flex-col"
          >
            <div>
              <h2 class="m-0 text-base font-semibold">Membres du workspace</h2>
              <p class="m-0 mt-1 text-xs text-[var(--muted)]">
                Les rôles déterminent les actions autorisées.
              </p>
            </div>
            <span class="rounded-full border border-[var(--line)] px-2.5 py-1 text-xs"
              >{{ members.length }} membres</span
            >
          </div>
          <UITable
            :key="tableMembers.length"
            :data="tableMembers"
            :columns="memberColumns"
            :ui="{
              table: 'w-full',
              th: 'px-5 py-3 text-left text-xs font-semibold text-[var(--muted)]',
              td: 'border-t border-[var(--line)] px-5 py-4 align-middle',
            }"
            :get-row-id="(member: Member) => member.email"
          >
            <template #name-cell="{ row }">
              <div class="flex min-w-0 items-center gap-3">
                <span class="member-avatar" :class="row.original.tone">{{
                  row.original.initials
                }}</span>
                <div class="min-w-0">
                  <p class="m-0 truncate text-sm font-semibold">{{ row.original.name }}</p>
                  <p class="m-0 mt-0.5 truncate text-xs text-[var(--muted)]">
                    {{ row.original.email }}
                  </p>
                </div>
              </div>
            </template>
            <template #role-cell="{ row }">
              <label class="sr-only" :for="`select:role-${row.original.email}:trigger`">
                Rôle de {{ row.original.name }}
              </label>
              <UIFormSelect
                :id="`role-${row.original.email}`"
                :model-value="[currentRole(row.original.email) ?? row.original.role]"
                :items="[
                  { label: 'Admin', value: 'Admin' },
                  { label: 'Editor', value: 'Editor' },
                  { label: 'Viewer', value: 'Viewer' },
                ]"
                :label="`Rôle de ${row.original.name}`"
                size="sm"
                @update:model-value="changeRole(row.original, $event)"
              />
            </template>
            <template #status-cell="{ row }">
              <span class="status" :class="{ pending: row.original.status !== 'Actif' }">
                <i aria-hidden="true"></i>{{ row.original.status }}
              </span>
            </template>
          </UITable>
          <form
            class="invite-form flex flex-wrap items-end gap-3 border-t border-[var(--line)] bg-[var(--wash)] px-5 py-4"
            @submit.prevent="inviteMember"
          >
            <label class="min-w-[190px] flex-1">
              <span class="sr-only">Inviter par e-mail</span>
              <UIFormInput
                id="invite-email"
                ref="inviteInput"
                v-model="inviteEmail"
                type="email"
                placeholder="nom@entreprise.fr"
                required
              />
            </label>
            <UIButton type="submit">Envoyer l’invitation</UIButton>
          </form>
        </UICardBase>
        <div class="mt-5 grid grid-cols-3 gap-3 max-[560px]:grid-cols-1">
          <UICardBase class="permission-card"
            ><span class="permission-mark">A</span><b>Admin</b>
            <p>Accès complet aux paramètres, membres et données.</p></UICardBase
          ><UICardBase class="permission-card"
            ><span class="permission-mark">E</span><b>Editor</b>
            <p>Peut gérer les projets, tableaux et intégrations.</p></UICardBase
          ><UICardBase class="permission-card"
            ><span class="permission-mark">V</span><b>Viewer</b>
            <p>Peut consulter les données et rapports partagés.</p></UICardBase
          >
        </div>
        <p class="mt-4 text-xs text-[var(--muted)]">
          Les invitations expirent après 7 jours. Vous pouvez modifier les rôles à tout moment.
        </p>
      </section>
    </div>
    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
  </main>
</template>

<style scoped>
.nav-item {
  display: block;
  border: 1px solid transparent;
  padding: 10px 11px;
  color: var(--color-neutral-text-subtle);
  text-decoration: none;
  white-space: nowrap;
}
.nav-item.active {
  border-color: var(--line);
  background: var(--color-primary-bg);
  color: var(--color-neutral-text);
  font-weight: 600;
}
.stat-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
}
.stat-label {
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.stat-card strong {
  font-size: 24px;
  font-weight: 650;
}
.stat-card small {
  color: var(--muted);
  font-size: 13px;
  font-weight: 400;
}
.member-avatar {
  display: grid;
  width: 38px;
  height: 38px;
  flex: none;
  place-items: center;
  border-radius: 50%;
  font-size: 11px;
  font-weight: 700;
}
.violet {
  background: var(--color-primary-fill-subtle);
  color: var(--color-primary-text);
}
.blue {
  background: var(--color-info-bg-subtle);
  color: var(--color-info-text);
}
.rose {
  background: var(--color-error-bg-subtle);
  color: var(--color-error-text);
}
.amber {
  background: var(--color-warning-bg-subtle);
  color: var(--color-warning-text);
}
.green {
  background: var(--color-success-bg-subtle);
  color: var(--color-success-text);
}
.status {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--color-success-text);
  font-size: 11px;
}
.status i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-success-fill);
}
.status.pending {
  color: var(--color-warning-text);
}
.status.pending i {
  background: var(--color-warning-fill);
}
.permission-card {
  display: grid;
  grid-template-columns: 28px 1fr;
  align-items: center;
  gap: 7px 9px;
  padding: 14px;
  font-size: 12px;
}
.permission-mark {
  display: grid;
  width: 27px;
  height: 27px;
  place-items: center;
  border: 1px solid var(--line);
  font-family: ui-monospace, monospace;
}
.permission-card p {
  grid-column: 1 / -1;
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}
.team-page :focus-visible {
  outline: 2px solid var(--color-success-border);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition: none !important;
    animation: none !important;
  }
}
@media (forced-colors: active) {
  .nav-item.active {
    border: 1px solid CanvasText;
  }
}
</style>
