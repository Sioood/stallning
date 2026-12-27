<script setup lang="ts">
import type { ChartLegendSeries } from '~ui/app/utils/Components/Chart/context'

import type { UITableColumn } from '~/utils/Components/Table/types'

type ProjectStatus = 'active' | 'attention' | 'paused'

type Project = {
  id: string
  name: string
  description: string
  members: string[]
  progress: number
  status: ProjectStatus
}

const UIBadge = resolveComponent('UIBadge')
const UIAvatar = resolveComponent('UIAvatar')

const activeTab = ref('overview')
const query = ref('')
const notice = ref('')

const tabs = [
  { icon: 'tabler:layout-dashboard', label: 'Vue d’ensemble', value: 'overview' },
  { icon: 'tabler:folder', label: 'Projets', value: 'projects' },
  { icon: 'tabler:users', label: 'Équipe', value: 'team' },
]

const projects = ref<Project[]>([
  {
    description: 'Refonte du portail client',
    id: 'PRJ-204',
    members: ['Marie Dupont', 'Ahmed Benali', 'Clara Nguyen'],
    name: 'Portail client',
    progress: 82,
    status: 'active',
  },
  {
    description: 'Bibliothèque de composants',
    id: 'PRJ-203',
    members: ['Tomás Ferreira', 'Léa Rousseau'],
    name: 'Design system',
    progress: 64,
    status: 'active',
  },
  {
    description: 'Migration vers le nouveau socle',
    id: 'PRJ-202',
    members: ['Ahmed Benali', 'Omar Said'],
    name: 'Plateforme',
    progress: 37,
    status: 'attention',
  },
  {
    description: 'Campagne du printemps',
    id: 'PRJ-201',
    members: ['Marie Dupont', 'Clara Nguyen'],
    name: 'Lancement produit',
    progress: 100,
    status: 'paused',
  },
])

const visibleProjects = computed(() => {
  const normalizedQuery = query.value.trim().toLocaleLowerCase('fr-FR')
  if (!normalizedQuery) return projects.value

  return projects.value.filter((project) =>
    `${project.name} ${project.description} ${project.id}`
      .toLocaleLowerCase('fr-FR')
      .includes(normalizedQuery),
  )
})

const statusIntent = {
  active: 'success',
  attention: 'warning',
  paused: 'neutral',
} as const

const statusLabel = {
  active: 'En cours',
  attention: 'À suivre',
  paused: 'En pause',
} as const

const activityData = [
  { completed: 14, index: 0, planned: 5 },
  { completed: 18, index: 1, planned: 7 },
  { completed: 16, index: 2, planned: 8 },
  { completed: 23, index: 3, planned: 6 },
  { completed: 21, index: 4, planned: 9 },
  { completed: 27, index: 5, planned: 7 },
  { completed: 24, index: 6, planned: 11 },
]

const activitySeries: ChartLegendSeries[] = [
  { key: 'completed', label: 'Terminées' },
  { key: 'planned', label: 'Planifiées' },
]

const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

const columns = computed<UITableColumn<Project>[]>(() => [
  {
    accessorKey: 'name',
    cell: ({ row }) =>
      h('div', { class: 'flex min-w-0 flex-col gap-0.5' }, [
        h('span', { class: 'txt-label truncate text-neutral-text' }, row.original.name),
        h('span', { class: 'txt-mono-caption text-neutral-text-muted' }, row.original.id),
      ]),
    header: 'Projet',
  },
  {
    accessorKey: 'members',
    cell: ({ row }) =>
      h(
        'div',
        { class: 'flex -space-x-2' },
        row.original.members.map((name) =>
          h(UIAvatar, {
            'aria-label': name,
            class: 'ring-2 ring-neutral-bg-subtle',
            key: name,
            'letters-only': true,
            name,
            size: 'xs',
          }),
        ),
      ),
    header: 'Équipe',
  },
  {
    accessorKey: 'status',
    cell: ({ row }) =>
      h(UIBadge, {
        intent: statusIntent[row.original.status],
        label: statusLabel[row.original.status],
        size: 'sm',
        variant: 'subtle',
      }),
    header: 'Statut',
  },
  {
    accessorKey: 'progress',
    cell: ({ row }) =>
      h('div', { class: 'flex min-w-24 items-center gap-2' }, [
        h('div', { class: 'min-w-0 flex-1' }, [
          h('div', { class: 'h-1.5 overflow-hidden rounded-full bg-neutral-bg-muted' }, [
            h('div', {
              class: 'h-full rounded-full bg-primary-bg',
              style: { width: `${row.original.progress}%` },
            }),
          ]),
        ]),
        h(
          'span',
          { class: 'txt-mono-caption text-neutral-text-muted' },
          `${row.original.progress}%`,
        ),
      ]),
    header: 'Avancement',
  },
  {
    accessorKey: 'description',
    cell: ({ row }) =>
      h(
        'button',
        {
          'aria-label': `Ouvrir ${row.original.name}`,
          class:
            'txt-caption text-neutral-text-subtle transition-colors hover:text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-border',
          onClick: () => {
            notice.value = `Projet sélectionné : ${row.original.name}`
          },
          title: row.original.description,
          type: 'button',
        },
        'Ouvrir',
      ),
    header: '',
  },
])

function createProject() {
  const nextNumber = 200 + projects.value.length + 1
  const project: Project = {
    description: 'Nouveau projet de l’équipe',
    id: `PRJ-${nextNumber}`,
    members: ['Marie Dupont'],
    name: `Nouveau projet ${projects.value.length + 1}`,
    progress: 0,
    status: 'active',
  }
  projects.value = [project, ...projects.value]
  activeTab.value = 'projects'
  notice.value = `${project.name} a été créé.`
}
</script>

<template>
  <div class="flex min-w-0 flex-col gap-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex min-w-0 items-center gap-2.5">
        <div
          class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-bg-subtle text-primary-text"
          aria-hidden="true"
        >
          <UIIcon name="tabler:briefcase-2" size="20" />
        </div>
        <div class="min-w-0">
          <p class="txt-label truncate text-neutral-text">Atelier Studio</p>
          <p class="txt-caption text-neutral-text-muted">Espace de travail · Paris</p>
        </div>
      </div>
      <UIButton
        size="sm"
        intent="primary"
        text="Nouveau projet"
        icon="tabler:plus"
        @click="createProject"
      />
    </div>

    <UITabs v-model="activeTab" :options="tabs" intent="primary" size="sm" />

    <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <UICardBase variant="subtle" intent="neutral" size="sm" class="min-w-0">
        <p class="txt-overline text-neutral-text-muted">Projets actifs</p>
        <p class="txt-numeric txt-h6 mt-1 text-neutral-text">12</p>
        <p class="txt-caption mt-1 text-success-text">+2 ce mois</p>
      </UICardBase>
      <UICardBase variant="subtle" intent="neutral" size="sm" class="min-w-0">
        <p class="txt-overline text-neutral-text-muted">Membres</p>
        <p class="txt-numeric txt-h6 mt-1 text-neutral-text">24</p>
        <p class="txt-caption mt-1 text-neutral-text-subtle">3 équipes</p>
      </UICardBase>
      <UICardBase variant="subtle" intent="neutral" size="sm" class="min-w-0">
        <p class="txt-overline text-neutral-text-muted">Tâches terminées</p>
        <p class="txt-numeric txt-h6 mt-1 text-neutral-text">86</p>
        <p class="txt-caption mt-1 text-success-text">+12 %</p>
      </UICardBase>
      <UICardBase variant="subtle" intent="neutral" size="sm" class="min-w-0">
        <p class="txt-overline text-neutral-text-muted">À examiner</p>
        <p class="txt-numeric txt-h6 mt-1 text-neutral-text">4</p>
        <p class="txt-caption mt-1 text-warning-text">Cette semaine</p>
      </UICardBase>
    </div>

    <div class="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1.35fr)_minmax(180px,0.65fr)]">
      <UICardBase variant="subtle" intent="neutral" size="md" class="min-w-0">
        <div class="mb-2 flex items-start justify-between gap-2">
          <div>
            <h3 class="txt-label text-neutral-text">Activité de l’équipe</h3>
            <p class="txt-caption text-neutral-text-subtle">Tâches, cette semaine</p>
          </div>
          <UIBadge intent="success" label="+18 %" size="sm" variant="subtle" />
        </div>
        <UIChartStackedBar
          :data="activityData"
          :series="activitySeries"
          :x="(d: (typeof activityData)[number]) => d.index"
          :y="[
            (d: (typeof activityData)[number]) => d.completed,
            (d: (typeof activityData)[number]) => d.planned,
          ]"
          :height="142"
          :legend="{ show: false }"
          :axis="{
            x: { tickFormat: (value: number) => days[value] ?? '', variant: 'default' },
            y: { variant: 'dashed' },
          }"
          aria-label="Activité de l’équipe sur sept jours"
        />
        <UIChartLegend :series="activitySeries" placement="bottom-start" size="sm" />
      </UICardBase>

      <UICardBase variant="subtle" intent="neutral" size="md" class="flex min-w-0 flex-col">
        <div class="mb-4 flex items-start justify-between gap-2">
          <div>
            <h3 class="txt-label text-neutral-text">Objectif du trimestre</h3>
            <p class="txt-caption text-neutral-text-subtle">Livraison des jalons</p>
          </div>
          <UIIcon name="tabler:target-arrow" class="text-neutral-text-muted" size="18" />
        </div>
        <div class="mb-2 flex items-baseline justify-between gap-2">
          <span class="txt-h6 txt-numeric text-neutral-text">68 %</span>
          <span class="txt-caption text-neutral-text-muted">17 / 25 jalons</span>
        </div>
        <UIProgress :model-value="68" label="Objectif du trimestre" intent="primary" size="md" />
        <div class="mt-4 flex items-center gap-2 border-t border-neutral-border-subtle pt-3">
          <UIAvatar name="Camille Laurent" letters-only size="sm" />
          <span class="txt-caption min-w-0 flex-1 truncate text-neutral-text-subtle">
            Responsable : Camille
          </span>
          <UIBadge intent="warning" label="3 en retard" size="sm" />
        </div>
      </UICardBase>
    </div>

    <section class="flex min-w-0 flex-col gap-3">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 class="txt-label text-neutral-text">Projets récents</h3>
          <p class="txt-caption text-neutral-text-subtle">
            Suivi et accès rapide aux projets de l’espace.
          </p>
        </div>
        <div class="w-full sm:w-56">
          <UIFormSearchInput v-model="query" placeholder="Rechercher un projet…" :debounce="150" />
        </div>
      </div>

      <div class="min-w-0 overflow-x-auto">
        <UITable :data="visibleProjects" :columns="columns" sticky="header" class="min-w-[34rem]" />
      </div>
      <p v-if="notice" role="status" class="txt-caption text-neutral-text-subtle">{{ notice }}</p>
      <p v-if="!visibleProjects.length" class="txt-caption py-3 text-neutral-text-muted">
        Aucun projet ne correspond à cette recherche.
      </p>
    </section>
  </div>
</template>
