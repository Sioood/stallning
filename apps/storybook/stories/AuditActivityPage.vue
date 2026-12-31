<script setup lang="ts">
import { getCoreRowModel, useVueTable } from '@tanstack/vue-table'
import { computed, h, shallowRef } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import UITable from '~ui/app/components/Table/index.vue'

import type { SelectItem } from '~ui/app/components/Form/Select/index.vue'
import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

type Kind = 'Accès' | 'Facturation' | 'Espace'
interface Activity {
  actor: string
  detail: string
  id: string
  kind: Kind
  time: string
}
const activities: readonly Activity[] = [
  {
    actor: 'Camille Durand',
    detail: 'A activé l’authentification à deux facteurs',
    id: 'evt-240618-01',
    kind: 'Accès',
    time: 'Aujourd’hui, 14:32',
  },
  {
    actor: 'Marc Laurent',
    detail: 'A téléchargé la facture INV-2024-005',
    id: 'evt-240618-02',
    kind: 'Facturation',
    time: 'Aujourd’hui, 13:08',
  },
  {
    actor: 'Inès Bernard',
    detail: 'A rejoint l’espace de travail',
    id: 'evt-240617-01',
    kind: 'Espace',
    time: 'Hier, 16:41',
  },
  {
    actor: 'Camille Durand',
    detail: 'A modifié les paramètres de sécurité',
    id: 'evt-240617-02',
    kind: 'Accès',
    time: 'Hier, 10:17',
  },
  {
    actor: 'Marc Laurent',
    detail: 'A mis à jour le moyen de paiement',
    id: 'evt-240614-01',
    kind: 'Facturation',
    time: '14 juin 2024, 09:23',
  },
  {
    actor: 'Camille Durand',
    detail: 'A invité lea@northstar.studio',
    id: 'evt-240613-01',
    kind: 'Espace',
    time: '13 juin 2024, 15:06',
  },
]
const query = shallowRef('')
const kindFilter = shallowRef<string[]>(['Tous les événements'])
const kindOptions: SelectItem[] = [
  { label: 'Tous les événements', value: 'Tous les événements' },
  { label: 'Accès', value: 'Accès' },
  { label: 'Facturation', value: 'Facturation' },
  { label: 'Espace', value: 'Espace' },
]
const notice = shallowRef('')
const visibleActivities = computed(() => {
  const normalized = query.value.trim().toLocaleLowerCase('fr-FR')
  return activities.filter((activity) => {
    const matchesText =
      !normalized ||
      `${activity.actor} ${activity.detail} ${activity.id}`
        .toLocaleLowerCase('fr-FR')
        .includes(normalized)
    return (
      matchesText &&
      (kindFilter.value[0] === 'Tous les événements' || activity.kind === kindFilter.value[0])
    )
  })
})

const activityColumns: UITableColumn<Activity>[] = [
  {
    accessorKey: 'actor',
    cell: ({ row }) => h('span', { class: 'font-semibold text-neutral-text' }, row.original.actor),
    header: 'MEMBRE',
  },
  { accessorKey: 'detail', header: 'ÉVÉNEMENT' },
  {
    accessorKey: 'kind',
    cell: ({ row }) =>
      h(UIBadge, {
        intent: 'neutral',
        label: row.original.kind,
        size: 'sm',
        variant: 'subtle',
      }),
    header: 'TYPE',
  },
  {
    accessorKey: 'id',
    cell: ({ row }) => h('span', { class: 'txt-mono-caption' }, row.original.id),
    header: 'IDENTIFIANT',
  },
  {
    accessorKey: 'time',
    cell: ({ row }) =>
      h('time', { class: 'whitespace-nowrap text-neutral-text-subtle' }, row.original.time),
    header: 'DATE',
  },
]

const activityTable = useVueTable<Activity>({
  get columns() {
    return activityColumns
  },
  get data() {
    return visibleActivities.value
  },
  getCoreRowModel: getCoreRowModel(),
})

function exportActivity() {
  const count = visibleActivities.value.length
  notice.value = `${count} événement${count > 1 ? 's' : ''} prêt${count > 1 ? 's' : ''} à être exporté${count > 1 ? 's' : ''}.`
}
function clearFilters() {
  query.value = ''
  kindFilter.value = ['Tous les événements']
  notice.value = 'Filtres effacés.'
}
</script>

<template>
  <main
    class="min-h-screen bg-primary-bg txt-label text-neutral-text"
    aria-labelledby="audit-title"
  >
    <header
      class="flex h-14 items-center justify-between gap-3 border-b border-neutral-border px-4 sm:px-8"
    >
      <nav
        class="flex min-w-0 items-center gap-2 txt-caption text-neutral-text-subtle"
        aria-label="Fil d’Ariane"
      >
        <span>Workspace</span><span aria-hidden="true">/</span
        ><span class="font-semibold text-neutral-text">Activité</span>
      </nav>
      <span class="shrink-0 txt-overline text-success-text">JOURNAL LOCAL</span>
    </header>
    <div class="mx-auto w-full max-w-[1120px] px-4 pt-6 pb-10 sm:px-8 sm:pt-9">
      <div class="mb-7 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="m-0 txt-overline text-neutral-text-subtle">SÉCURITÉ & TRANSPARENCE</p>
          <h1 id="audit-title" class="mt-2 mb-1 txt-h4">Audit & activité</h1>
          <p class="m-0 txt-base text-neutral-text-subtle">
            Suivez les changements importants dans votre espace de travail.
          </p>
        </div>
        <UIButton intent="neutral" variant="subtle" size="sm" @click="exportActivity"
          >Exporter le journal</UIButton
        >
      </div>
      <section class="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Résumé du journal">
        <article
          v-for="summary in [
            { label: 'ÉVÉNEMENTS · 30 JOURS', value: '128' },
            { label: 'MEMBRES ACTIFS', value: '12' },
            { label: 'DERNIÈRE ACTIVITÉ', value: 'Aujourd’hui' },
          ]"
          :key="summary.label"
        >
          <UICardBase intent="neutral" variant="default" size="sm">
            <p class="m-0 txt-overline text-neutral-text-subtle">{{ summary.label }}</p>
            <strong class="mt-2 block txt-h6 font-semibold">{{ summary.value }}</strong>
          </UICardBase>
        </article>
      </section>
      <UICardBase
        intent="neutral"
        role="region"
        aria-labelledby="activity-list-title"
        :ui="{ root: 'overflow-hidden', body: 'p-0' }"
      >
        <div
          class="flex flex-col items-start gap-3 border-b border-neutral-border bg-primary-bg-subtle px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h2 id="activity-list-title" class="m-0 txt-label font-semibold">Activité récente</h2>
            <p class="mt-1 mb-0 txt-caption text-neutral-text-subtle">
              Événements enregistrés · fuseau horaire local
            </p>
          </div>
          <span class="txt-caption text-neutral-text-subtle"
            >{{ visibleActivities.length }} résultat{{
              visibleActivities.length > 1 ? 's' : ''
            }}</span
          >
        </div>
        <div
          class="grid grid-cols-1 gap-3 border-b border-neutral-border p-4 sm:grid-cols-[minmax(160px,1fr)_190px_auto]"
        >
          <label class="flex min-w-0 flex-col gap-2">
            <span class="txt-caption text-primary-text">Rechercher</span>
            <UIFormSearchInput
              v-model="query"
              :debounce="0"
              placeholder="Nom, action ou identifiant"
            />
          </label>
          <div class="flex min-w-0 flex-col gap-2">
            <label
              id="audit-kind-filter-label"
              class="txt-caption text-primary-text"
              for="select:audit-kind-filter:trigger"
              >Type d’événement</label
            >
            <UIFormSelect
              id="audit-kind-filter"
              v-model="kindFilter"
              :ids="{ label: 'audit-kind-filter-label' }"
              :items="kindOptions"
              size="sm"
              :portalled="false"
            />
          </div>
          <UIButton
            type="button"
            intent="neutral"
            variant="subtle"
            size="sm"
            class="justify-self-start sm:self-end"
            @click="clearFilters"
          >
            Effacer
          </UIButton>
        </div>
        <UITable
          :value="activityTable"
          caption="Activité récente"
          empty="Aucun événement ne correspond à ces filtres."
          aria-label="Journal d’activité"
          role="region"
          tabindex="0"
          :ui="{ base: 'min-w-[48rem]' }"
        />
      </UICardBase>
      <UIAlert v-if="notice" class="mt-4" intent="success" :title="notice" />
      <p class="mt-4 mb-0 txt-caption text-neutral-text-subtle">
        Les événements sont conservés pendant 12 mois. Les heures sont affichées selon les
        préférences de votre navigateur.
      </p>
    </div>
  </main>
</template>
