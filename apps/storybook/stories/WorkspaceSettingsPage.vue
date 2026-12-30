<script setup lang="ts">
import { computed, h, shallowRef } from 'vue'

import UIAvatar from '~ui/app/components/Avatar/index.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import type { SelectItem } from '~ui/app/components/Form/Select/index.vue'
import UILink from '~ui/app/components/Link.vue'
import UISwitch from '~ui/app/components/Switch.vue'
import UITable from '~ui/app/components/Table/index.vue'
import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

interface Member {
  email: string
  initials: string
  name: string
  role: 'Owner' | 'Admin' | 'Member'
}

const workspaceName = shallowRef('Northstar Studio')
const workspaceSlug = shallowRef('northstar-studio')
const inviteEmail = shallowRef('')
const allowGuests = shallowRef(false)
const weeklyDigest = shallowRef(true)
const savedMessage = shallowRef('')
const members = shallowRef<Member[]>([
  { email: 'camille@northstar.studio', initials: 'CD', name: 'Camille Durand', role: 'Owner' },
  { email: 'marc@northstar.studio', initials: 'ML', name: 'Marc Laurent', role: 'Admin' },
  { email: 'ines@northstar.studio', initials: 'IB', name: 'Inès Bernard', role: 'Member' },
])

const cardUi = { body: 'flex flex-col gap-5 p-5 sm:p-6' }
const asideCardUi = { body: 'flex flex-col gap-4 p-5' }

const sections = [
  { current: true, href: '#general', label: 'Général' },
  { current: false, href: '#members', label: 'Membres' },
  { current: false, href: '#preferences', label: 'Préférences' },
] as const

const memberCount = computed(() => `${members.value.length} membres`)
const memberTableKey = computed(() =>
  members.value.map((member) => `${member.email}:${member.role}`).join('|'),
)
const roleOptions: SelectItem[] = [
  { label: 'Propriétaire', value: 'Owner' },
  { label: 'Administrateur', value: 'Admin' },
  { label: 'Membre', value: 'Member' },
]

function updateMemberRole(email: string, value: string | undefined) {
  if (value !== 'Owner' && value !== 'Admin' && value !== 'Member') return
  members.value = members.value.map((member) =>
    member.email === email ? { ...member, role: value } : member,
  )
}

const memberColumns: UITableColumn<Member>[] = [
  {
    accessorKey: 'name',
    cell: ({ row }) =>
      h('div', { class: 'flex min-w-0 items-center gap-3' }, [
        h(UIAvatar, {
          'aria-label': row.original.name,
          class: 'shrink-0',
          lettersOnly: true,
          name: row.original.name,
          role: 'img',
          size: 'sm',
        }),
        h('div', { class: 'min-w-0' }, [
          h('p', { class: 'truncate txt-label text-neutral-text' }, row.original.name),
          h('p', { class: 'truncate txt-caption text-neutral-text-subtle' }, row.original.email),
        ]),
      ]),
    header: 'Membre',
  },
  {
    accessorKey: 'role',
    cell: ({ row }) => {
      const labelId = `member-role-label-${row.original.email}`
      const triggerId = `member-role-trigger-${row.original.email}`
      return h('div', { class: 'min-w-36' }, [
        h(
          'label',
          { class: 'sr-only', for: triggerId, id: labelId },
          `Rôle de ${row.original.name}`,
        ),
        h(UIFormSelect, {
          class: 'min-w-36',
          id: `member-role-${row.original.email}`,
          ids: { label: labelId, trigger: triggerId },
          items: roleOptions,
          modelValue: [row.original.role],
          'onUpdate:modelValue': (values: string[]) =>
            updateMemberRole(row.original.email, values[0]),
          showClear: false,
          size: 'sm',
        }),
      ])
    },
    header: 'Rôle',
  },
]

function saveWorkspace() {
  workspaceSlug.value = workspaceName.value
    .trim()
    .toLocaleLowerCase('fr-FR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  savedMessage.value = 'Les paramètres de l’espace ont été enregistrés.'
}

function inviteMember() {
  const email = inviteEmail.value.trim().toLocaleLowerCase('fr-FR')
  if (!email || members.value.some((member) => member.email === email)) return
  const name = email.split('@')[0]?.replace(/[._-]+/g, ' ') ?? email
  members.value = [
    ...members.value,
    {
      email,
      initials: name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0]?.toLocaleUpperCase('fr-FR') ?? '')
        .join(''),
      name: name.replace(/\b\p{L}/gu, (letter) => letter.toLocaleUpperCase('fr-FR')),
      role: 'Member',
    },
  ]
  inviteEmail.value = ''
  savedMessage.value = `Invitation envoyée à ${email}.`
}
</script>

<template>
  <main
    class="min-h-screen bg-neutral-bg text-neutral-text md:grid md:grid-cols-[232px_minmax(0,1fr)]"
    aria-labelledby="workspace-settings-title"
  >
    <aside
      class="border-b border-neutral-border bg-neutral-surface-subtle px-5 py-5 md:min-h-screen md:border-r md:border-b-0 md:px-6 md:py-7"
    >
      <UILink
        to="#workspace-settings-title"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'flex w-max items-center gap-3 text-neutral-text no-underline hover:no-underline',
        }"
      >
        <UIAvatar
          name="Northstar Studio"
          letters-only
          size="md"
          intent="primary"
          aria-hidden="true"
        />
        <span class="txt-label">Northstar Studio</span>
      </UILink>
      <p class="mb-2 mt-8 txt-overline text-neutral-text-subtle">Espace de travail</p>
      <nav aria-label="Paramètres de l’espace">
        <ul class="m-0 flex list-none gap-1 overflow-x-auto p-0 md:flex-col">
          <li
            v-for="section in sections"
            :key="section.href"
            :aria-current="section.current ? 'page' : undefined"
          >
            <UILink
              :to="section.href"
              intent="neutral"
              variant="ghost"
              :ui="{
                root: section.current
                  ? 'block whitespace-nowrap rounded-sm bg-neutral-surface px-3 py-2 txt-label text-neutral-text no-underline ring-1 ring-neutral-border hover:no-underline'
                  : 'block whitespace-nowrap rounded-sm px-3 py-2 txt-label text-neutral-text-subtle no-underline hover:bg-neutral-surface hover:text-neutral-text hover:no-underline',
              }"
            >
              {{ section.label }}
            </UILink>
          </li>
        </ul>
      </nav>
      <div class="mt-8 hidden border-t border-neutral-border pt-5 md:block">
        <p class="txt-caption text-neutral-text-subtle">Forfait actuel</p>
        <p class="mt-1 txt-label text-neutral-text">Équipe · 12 / 20 places</p>
        <UILink
          to="#billing"
          intent="primary"
          :ui="{ root: 'mt-3 inline-block txt-caption font-medium' }"
        >
          Gérer la facturation
        </UILink>
      </div>
    </aside>

    <section class="min-w-0 px-4 py-6 sm:px-7 md:px-10 md:py-9 lg:px-14">
      <header
        class="mx-auto flex w-full max-w-4xl flex-wrap items-end justify-between gap-4 border-b border-neutral-border pb-6"
      >
        <div>
          <p class="txt-overline text-neutral-text-subtle">Paramètres · Northstar Studio</p>
          <h1 id="workspace-settings-title" class="mt-2 txt-h2 text-neutral-text">
            Espace de travail
          </h1>
          <p class="mt-2 max-w-xl txt-base text-neutral-text-subtle">
            Gérez les informations, les accès et les préférences de votre équipe.
          </p>
        </div>
        <UIButton type="button" intent="primary" size="sm" @click="saveWorkspace"
          >Enregistrer</UIButton
        >
      </header>

      <div class="mx-auto mt-7 grid w-full max-w-4xl gap-6 lg:grid-cols-[minmax(0,1fr)_250px]">
        <div class="flex min-w-0 flex-col gap-6">
          <UICardBase id="general" intent="neutral" :ui="cardUi">
            <div>
              <h2 class="txt-h5 text-neutral-text">Informations générales</h2>
              <p class="mt-1 txt-caption text-neutral-text-subtle">
                Ces informations sont visibles par les membres de l’espace.
              </p>
            </div>
            <label class="flex flex-col gap-2 txt-label text-primary-text">
              Nom de l’espace
              <UIFormInput v-model="workspaceName" name="workspace-name" aria-required="true" />
            </label>
            <div class="flex flex-col gap-2">
              <label class="flex flex-col gap-2 txt-label text-primary-text">
                Adresse de l’espace
                <UIFormInput
                  v-model="workspaceSlug"
                  name="workspace-slug"
                  aria-describedby="workspace-slug-help"
                />
              </label>
              <p id="workspace-slug-help" class="txt-caption text-neutral-text-subtle">
                Utilisez une adresse courte, facile à partager.
              </p>
            </div>
            <div class="flex items-center gap-3 border-t border-neutral-border pt-4">
              <UIAvatar
                name="Northstar Studio"
                :letters-only="true"
                size="md"
                role="img"
                aria-label="Logo Northstar Studio"
              />
              <div class="min-w-0 flex-1">
                <p class="txt-label text-neutral-text">Logo de l’espace</p>
                <p class="mt-1 txt-caption text-neutral-text-subtle">PNG ou SVG · 2 Mo maximum</p>
              </div>
              <UIButton
                type="button"
                intent="neutral"
                variant="subtle"
                size="sm"
                @click="
                  savedMessage = 'Le logo peut être modifié dans la bibliothèque de fichiers.'
                "
                >Modifier</UIButton
              >
            </div>
          </UICardBase>

          <UICardBase id="members" intent="neutral" :ui="cardUi">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 class="txt-h5 text-neutral-text">Membres</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  {{ memberCount }} · gérez les personnes qui ont accès.
                </p>
              </div>
              <UIBadge intent="neutral" variant="subtle">12 places disponibles</UIBadge>
            </div>
            <form
              class="flex flex-col gap-2 sm:flex-row sm:items-end"
              @submit.prevent="inviteMember"
            >
              <label class="flex min-w-0 flex-1 flex-col gap-2 txt-label text-primary-text">
                Inviter par e-mail
                <UIFormInput
                  v-model="inviteEmail"
                  name="invite-email"
                  type="email"
                  placeholder="nom@exemple.fr"
                />
              </label>
              <UIButton
                type="submit"
                intent="neutral"
                variant="subtle"
                :disabled="!inviteEmail.trim()"
                >Inviter</UIButton
              >
            </form>
            <div class="overflow-x-auto border-y border-neutral-border">
              <UITable
                :key="memberTableKey"
                :data="members"
                :columns="memberColumns"
                caption="Membres de l’espace"
                class="min-w-[30rem]"
              />
            </div>
          </UICardBase>

          <UICardBase id="preferences" intent="neutral" :ui="cardUi">
            <div>
              <h2 class="txt-h5 text-neutral-text">Préférences</h2>
              <p class="mt-1 txt-caption text-neutral-text-subtle">
                Choisissez comment l’équipe collabore.
              </p>
            </div>
            <div
              class="flex items-center justify-between gap-4 border-t border-neutral-border pt-4"
            >
              <div>
                <p class="txt-label text-neutral-text">Invités externes</p>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Autoriser les invités à rejoindre les projets.
                </p>
              </div>
              <div class="shrink-0">
                <UISwitch
                  v-model:model-value="allowGuests"
                  label="Invités externes"
                  :ui="{ label: 'sr-only' }"
                />
              </div>
            </div>
            <div
              class="flex items-center justify-between gap-4 border-t border-neutral-border pt-4"
            >
              <div>
                <p class="txt-label text-neutral-text">Récapitulatif hebdomadaire</p>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Recevoir un résumé de l’activité le lundi.
                </p>
              </div>
              <div class="shrink-0">
                <UISwitch
                  v-model:model-value="weeklyDigest"
                  label="Récapitulatif hebdomadaire"
                  :ui="{ label: 'sr-only' }"
                />
              </div>
            </div>
          </UICardBase>
          <p v-if="savedMessage" class="txt-caption text-success-text" role="status">
            {{ savedMessage }}
          </p>
        </div>

        <aside class="flex flex-col gap-4 lg:pt-1" aria-label="Résumé de l’espace">
          <UICardBase intent="neutral" :ui="asideCardUi">
            <div class="flex items-center justify-between gap-3">
              <h2 class="txt-label text-neutral-text">État de l’espace</h2>
              <UIBadge intent="success" variant="subtle" size="sm">Opérationnel</UIBadge>
            </div>
            <p class="txt-caption text-neutral-text-subtle">Votre équipe est prête à collaborer.</p>
            <div class="border-t border-neutral-border pt-3">
              <p class="txt-caption text-neutral-text-subtle">Créé le</p>
              <p class="mt-1 txt-label text-neutral-text">12 mars 2023</p>
            </div>
            <div class="border-t border-neutral-border pt-3">
              <p class="txt-caption text-neutral-text-subtle">Identifiant</p>
              <p class="mt-1 break-all font-mono txt-caption text-neutral-text">
                ws_northstar_84f2
              </p>
            </div>
          </UICardBase>
          <UICardBase intent="neutral" :ui="asideCardUi">
            <h2 class="txt-label text-neutral-text">Besoin d’aide ?</h2>
            <p class="txt-caption text-neutral-text-subtle">
              Consultez le guide de gestion des espaces.
            </p>
            <UIButton
              type="button"
              intent="neutral"
              variant="subtle"
              size="sm"
              @click="savedMessage = 'Le guide de gestion est prêt à être consulté.'"
              >Voir le guide</UIButton
            >
          </UICardBase>
        </aside>
      </div>
    </section>
  </main>
</template>
