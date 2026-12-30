<script setup lang="ts">
import { computed, h, shallowRef } from 'vue'

import UIButton from '~ui/app/components/Button.vue'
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
    cell: ({ row }) => h('span', { class: 'font-semibold' }, row.original.actor),
    header: 'MEMBRE',
  },
  { accessorKey: 'detail', header: 'ÉVÉNEMENT' },
  {
    accessorKey: 'kind',
    cell: ({ row }) =>
      h('span', { class: 'border border-[var(--line)] px-1.5 py-0.5' }, row.original.kind),
    header: 'TYPE',
  },
  {
    accessorKey: 'id',
    cell: ({ row }) => h('span', { class: 'font-[ui-monospace,monospace]' }, row.original.id),
    header: 'IDENTIFIANT',
  },
  {
    accessorKey: 'time',
    cell: ({ row }) =>
      h('time', { class: 'whitespace-nowrap text-[var(--muted)]' }, row.original.time),
    header: 'DATE',
  },
]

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
    class="audit min-h-screen bg-[var(--color-primary-bg)] font-[Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe_UI,sans-serif] text-sm leading-[1.45] text-[var(--color-neutral-text)] [--ink:var(--color-neutral-text)] [--muted:var(--color-neutral-text-muted)] [--line:var(--color-neutral-border)] [--paper:var(--color-primary-bg)] [--wash:var(--color-primary-bg-subtle)]"
    aria-labelledby="audit-title"
  >
    <header
      class="flex h-14 items-center justify-between border-b border-[var(--line)] px-8 max-[600px]:px-4"
    >
      <nav class="flex items-center gap-2 text-xs text-[var(--muted)]" aria-label="Fil d’Ariane">
        <span>Workspace</span><span aria-hidden="true">/</span
        ><span class="font-semibold text-[var(--ink)]">Activité</span>
      </nav>
      <span class="text-[10px] tracking-[0.08em] text-[var(--color-success-text)]"
        >JOURNAL LOCAL</span
      >
    </header>
    <div class="mx-auto w-[min(100%,1120px)] px-8 pt-9 pb-10 max-[700px]:px-4 max-[700px]:pt-6">
      <div
        class="activity-heading mb-7 flex items-end justify-between gap-4 max-[600px]:items-start max-[600px]:flex-col"
      >
        <div>
          <p class="m-0 text-[10px] font-bold tracking-[0.13em] text-[var(--muted)]">
            SÉCURITÉ & TRANSPARENCE
          </p>
          <h1
            id="audit-title"
            class="mt-2 mb-1 text-[clamp(26px,4vw,34px)] font-semibold tracking-[-0.045em]"
          >
            Audit & activité
          </h1>
          <p class="m-0 text-sm text-[var(--muted)]">
            Suivez les changements importants dans votre espace de travail.
          </p>
        </div>
        <UIButton intent="neutral" variant="outline" size="sm" @click="exportActivity"
          >Exporter le journal</UIButton
        >
      </div>
      <section
        class="summary-grid mb-6 grid grid-cols-3 gap-3 max-[600px]:grid-cols-1"
        aria-label="Résumé du journal"
      >
        <article
          v-for="summary in [
            { label: 'ÉVÉNEMENTS · 30 JOURS', value: '128' },
            { label: 'MEMBRES ACTIFS', value: '12' },
            { label: 'DERNIÈRE ACTIVITÉ', value: 'Aujourd’hui' },
          ]"
          :key="summary.label"
        >
          <UICardBase
            intent="neutral"
            variant="default"
            size="sm"
            :ui="{
              root: 'rounded-none border border-[var(--line)] bg-[var(--paper)]',
              body: 'px-4 py-3',
            }"
          >
            <p class="m-0 text-[10px] font-bold tracking-[0.1em] text-[var(--muted)]">
              {{ summary.label }}
            </p>
            <strong class="mt-2 block text-lg font-semibold">{{ summary.value }}</strong>
          </UICardBase>
        </article>
      </section>
      <section
        class="border border-[var(--line)] bg-[var(--paper)]"
        aria-labelledby="activity-list-title"
      >
        <div
          class="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--wash)] px-4 py-3 max-[560px]:items-start max-[560px]:flex-col"
        >
          <div>
            <h2 id="activity-list-title" class="m-0 text-sm font-semibold">Activité récente</h2>
            <p class="mt-1 mb-0 text-[11px] text-[var(--muted)]">
              Événements enregistrés · fuseau horaire local
            </p>
          </div>
          <span class="text-[11px] text-[var(--muted)]"
            >{{ visibleActivities.length }} résultat{{
              visibleActivities.length > 1 ? 's' : ''
            }}</span
          >
        </div>
        <div
          class="grid grid-cols-[minmax(160px,1fr)_190px_auto] gap-3 border-b border-[var(--line)] p-4 max-[600px]:grid-cols-1"
        >
          <UIFormSearchInput
            v-model="query"
            :debounce="0"
            label="Rechercher"
            placeholder="Nom, action ou identifiant"
          />
          <UIFormSelect
            v-model="kindFilter"
            :items="kindOptions"
            label="Type d’événement"
            size="sm"
            :portalled="false"
          /><UIButton
            type="button"
            intent="neutral"
            variant="outline"
            size="sm"
            class="self-end max-[600px]:justify-self-start"
            @click="clearFilters"
          >
            Effacer
          </UIButton>
        </div>
        <div class="overflow-x-auto">
          <UITable
            :key="`${query}:${kindFilter[0]}`"
            :data="visibleActivities"
            :columns="activityColumns"
            caption="Activité récente"
            empty="Aucun événement ne correspond à ces filtres."
            class="min-w-[48rem] text-xs"
          />
        </div>
      </section>
      <p v-if="notice" class="mt-4 mb-0 text-xs text-[var(--color-success-text)]" role="status">
        {{ notice }}
      </p>
      <p class="mt-4 mb-0 text-[11px] text-[var(--muted)]">
        Les événements sont conservés pendant 12 mois. Les heures sont affichées selon les
        préférences de votre navigateur.
      </p>
    </div>
  </main>
</template>
<style scoped>
@media (max-width: 600px) {
  .activity-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .summary-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
