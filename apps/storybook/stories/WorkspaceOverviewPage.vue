<script setup lang="ts">
import { computed, h, ref } from 'vue'

import UIAvatar from '~ui/app/components/Avatar/index.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIChartLegend from '~ui/app/components/Chart/Legend.vue'
import UIChartStackedBar from '~ui/app/components/Chart/StackedBar.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
import UILink from '~ui/app/components/Link.vue'
import UIProgress from '~ui/app/components/Progress/index.vue'
import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'
import UITable from '~ui/app/components/Table/index.vue'
import type { ChartLegendSeries } from '~ui/app/utils/Components/Chart/context'
import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

type ProjectStatus = 'active' | 'attention' | 'paused'
type ProjectFilter = 'all' | ProjectStatus

interface Project {
  description: string
  id: string
  members: string[]
  name: string
  progress: number
  status: ProjectStatus
}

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

const query = ref('')
const projectFilter = ref<ProjectFilter>('all')
const announcement = ref('')
const projectFilterOptions = [
  { label: 'Tous les projets', value: 'all' },
  { label: 'En cours', value: 'active' },
  { label: 'À suivre', value: 'attention' },
  { label: 'En pause', value: 'paused' },
] satisfies { label: string; value: ProjectFilter }[]

const navItems = [
  { current: true, href: '#overview', label: 'Vue d’ensemble' },
  { current: false, href: '#projects', label: 'Projets' },
  { current: false, href: '#team', label: 'Équipe' },
] as const

const activeMembers = ['Marie Dupont', 'Ahmed Benali', 'Clara Nguyen']

const visibleProjects = computed(() => {
  const normalizedQuery = query.value.trim().toLocaleLowerCase('fr-FR')
  return projects.value.filter((project) => {
    const matchesText =
      !normalizedQuery ||
      `${project.name} ${project.description} ${project.id}`
        .toLocaleLowerCase('fr-FR')
        .includes(normalizedQuery)
    const matchesStatus = projectFilter.value === 'all' || project.status === projectFilter.value
    return matchesText && matchesStatus
  })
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

const columns: UITableColumn<Project>[] = [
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
        'ul',
        {
          'aria-label': `Équipe de ${row.original.name}`,
          class: 'm-0 flex list-none -space-x-2 p-0',
        },
        row.original.members.map((name) =>
          h('li', { key: name }, [
            h(UIAvatar, {
              'aria-label': name,
              class: 'ring-2 ring-neutral-bg',
              lettersOnly: true,
              name,
              role: 'img',
              size: 'sm',
            }),
          ]),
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
      h(
        'div',
        {
          'aria-label': `Avancement de ${row.original.name}`,
          class: 'min-w-28',
          role: 'group',
        },
        [
          h(UIProgress, {
            intent: 'primary',
            label: `Avancement de ${row.original.name}`,
            modelValue: row.original.progress,
            size: 'sm',
            ui: {
              label: 'sr-only',
              root: 'min-w-28 grid-cols-1 gap-1',
              valueText: 'txt-mono-caption',
            },
          }),
        ],
      ),
    header: 'Avancement',
  },
  {
    accessorKey: 'description',
    cell: ({ row }) =>
      h(
        UIButton,
        {
          'aria-label': `Ouvrir ${row.original.name}`,
          class: 'txt-caption text-neutral-text-subtle hover:text-neutral-text',
          intent: 'neutral',
          onClick: () => {
            announcement.value = `Projet sélectionné : ${row.original.name}`
          },
          size: 'sm',
          title: row.original.description,
          type: 'button',
          variant: 'ghost',
        },
        { default: () => 'Ouvrir' },
      ),
    header: () => h('span', { class: 'sr-only' }, 'Actions'),
  },
]

function createProject() {
  const number = projects.value.length + 1
  const project: Project = {
    description: 'Nouveau projet de l’équipe',
    id: `PRJ-${200 + number}`,
    members: ['Camille Laurent'],
    name: `Nouveau projet ${number}`,
    progress: 0,
    status: 'active',
  }
  projects.value = [project, ...projects.value]
  projectFilter.value = 'all'
  query.value = ''
  announcement.value = `${project.name} a été créé.`
}

function inviteMember() {
  announcement.value = 'Invitation de membre ouverte dans cette démonstration locale.'
}

function viewProfile() {
  announcement.value = 'Profil de Camille Laurent ouvert dans cette démonstration locale.'
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="overview-title">
    <div
      class="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-8"
    >
      <aside class="hidden lg:block">
        <div class="sticky top-6 flex flex-col gap-8">
          <UILink
            to="#overview"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'flex w-fit items-center gap-3 text-neutral-text no-underline hover:no-underline',
            }"
          >
            <UIAvatar
              name="Northstar Studio"
              letters-only
              size="md"
              intent="primary"
              aria-hidden="true"
            />
            <span class="min-w-0">
              <span class="txt-label block truncate">Northstar Studio</span>
              <span class="txt-caption block text-neutral-text-muted">Espace de travail</span>
            </span>
          </UILink>
          <nav aria-label="Navigation de l’espace">
            <ul class="m-0 flex list-none flex-col gap-1 p-0">
              <li
                v-for="item in navItems"
                :key="item.href"
                :aria-current="item.current ? 'page' : undefined"
              >
                <UILink
                  :to="item.href"
                  intent="neutral"
                  variant="ghost"
                  :ui="{
                    root: item.current
                      ? 'block rounded-sm bg-primary-surface-subtle px-3 py-2 txt-caption font-medium text-primary-text no-underline hover:no-underline'
                      : 'block rounded-sm px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:text-neutral-text hover:no-underline',
                  }"
                >
                  {{ item.label }}
                </UILink>
              </li>
            </ul>
          </nav>
          <UICardBase intent="neutral" size="sm">
            <div class="flex items-center gap-2">
              <UIAvatar name="Camille Laurent" letters-only size="sm" aria-hidden="true" />
              <span class="min-w-0 flex-1">
                <span class="txt-caption block truncate text-neutral-text">Camille Laurent</span>
                <span class="txt-mono-caption block truncate text-neutral-text-muted"
                  >Propriétaire</span
                >
              </span>
              <UIBadge intent="success" label="Pro" size="sm" variant="subtle" />
            </div>
          </UICardBase>
        </div>
      </aside>

      <div id="overview" class="flex min-w-0 flex-col gap-6">
        <header class="flex flex-wrap items-center justify-between gap-4">
          <div class="min-w-0">
            <p class="txt-overline mb-1 text-neutral-text-muted">MARDI 18 JUIN 2024</p>
            <h1 id="overview-title" class="txt-h4 mb-1 text-neutral-text">Vue d’ensemble</h1>
            <p class="txt-caption text-neutral-text-subtle">
              Voici ce qui se passe dans votre espace de travail.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <ul class="m-0 flex list-none -space-x-2 p-0" aria-label="Membres actifs">
              <li v-for="member in activeMembers" :key="member">
                <UIAvatar
                  :name="member"
                  :aria-label="member"
                  role="img"
                  letters-only
                  size="sm"
                  class="ring-2 ring-neutral-bg"
                />
              </li>
            </ul>
            <UIButton
              size="sm"
              variant="subtle"
              intent="neutral"
              text="Inviter"
              @click="inviteMember"
            />
            <UIButton
              size="sm"
              intent="primary"
              text="Nouveau projet"
              icon="tabler:plus"
              @click="createProject"
            />
          </div>
        </header>

        <nav
          class="border-b border-neutral-border-subtle lg:hidden"
          aria-label="Navigation de l’espace"
        >
          <ul class="m-0 flex list-none gap-1 p-0">
            <li
              v-for="item in navItems"
              :key="item.href"
              :aria-current="item.current ? 'page' : undefined"
            >
              <UILink
                :to="item.href"
                intent="neutral"
                variant="ghost"
                :ui="{
                  root: item.current
                    ? 'block border-b-2 border-primary-border px-3 py-2 txt-caption font-medium text-primary-text no-underline hover:no-underline'
                    : 'block border-b-2 border-transparent px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:no-underline',
                }"
              >
                {{ item.label }}
              </UILink>
            </li>
          </ul>
        </nav>

        <section aria-label="Indicateurs de l’espace">
          <ul class="m-0 grid list-none grid-cols-2 gap-3 p-0 xl:grid-cols-4">
            <li>
              <UICardBase intent="neutral" :ui="{ root: 'h-full' }">
                <p class="txt-caption text-neutral-text-muted">Projets actifs</p>
                <p class="txt-numeric txt-h5 mt-2 text-neutral-text">12</p>
                <p class="txt-caption mt-1 text-success-text">+2 ce mois</p>
              </UICardBase>
            </li>
            <li>
              <UICardBase intent="neutral" :ui="{ root: 'h-full' }">
                <p class="txt-caption text-neutral-text-muted">Membres</p>
                <p class="txt-numeric txt-h5 mt-2 text-neutral-text">24</p>
                <p class="txt-caption mt-1 text-neutral-text-subtle">3 équipes</p>
              </UICardBase>
            </li>
            <li>
              <UICardBase intent="neutral" :ui="{ root: 'h-full' }">
                <p class="txt-caption text-neutral-text-muted">Tâches terminées</p>
                <p class="txt-numeric txt-h5 mt-2 text-neutral-text">86</p>
                <p class="txt-caption mt-1 text-success-text">+12 %</p>
              </UICardBase>
            </li>
            <li>
              <UICardBase intent="neutral" :ui="{ root: 'h-full' }">
                <p class="txt-caption text-neutral-text-muted">À examiner</p>
                <p class="txt-numeric txt-h5 mt-2 text-neutral-text">4</p>
                <p class="txt-caption mt-1 text-warning-text">Cette semaine</p>
              </UICardBase>
            </li>
          </ul>
        </section>

        <section
          class="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)]"
          aria-label="Activité et objectifs"
        >
          <UICardBase intent="neutral" :ui="{ root: 'min-w-0' }">
            <div class="mb-3 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 class="txt-label text-neutral-text">Activité de l’équipe</h2>
                <p class="txt-caption mt-1 text-neutral-text-subtle">Tâches, cette semaine</p>
              </div>
              <UIBadge intent="success" label="+18 %" size="sm" variant="subtle" />
            </div>
            <div class="min-w-0 overflow-x-auto">
              <UIChartStackedBar
                :data="activityData"
                :series="activitySeries"
                :x="(d: (typeof activityData)[number]) => d.index"
                :y="[
                  (d: (typeof activityData)[number]) => d.completed,
                  (d: (typeof activityData)[number]) => d.planned,
                ]"
                :height="176"
                :legend="{ show: false }"
                :axis="{
                  x: { tickFormat: (value: number) => days[value] ?? '', variant: 'default' },
                  y: { variant: 'dashed' },
                }"
                aria-label="Activité de l’équipe sur sept jours"
              />
            </div>
            <UIChartLegend :series="activitySeries" placement="bottom-start" size="sm" />
          </UICardBase>

          <UICardBase intent="neutral" :ui="{ root: 'min-w-0' }">
            <div class="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 class="txt-label text-neutral-text">Objectif du trimestre</h2>
                <p class="txt-caption mt-1 text-neutral-text-subtle">Livraison des jalons</p>
              </div>
              <UIBadge intent="warning" label="3 en retard" size="sm" variant="subtle" />
            </div>
            <div class="mb-2 flex items-baseline justify-between gap-2">
              <span class="txt-h5 txt-numeric text-neutral-text">68 %</span>
              <span class="txt-caption text-neutral-text-muted">17 / 25 jalons</span>
            </div>
            <UIProgress
              :model-value="68"
              label="Objectif du trimestre"
              intent="primary"
              size="md"
              :ui="{ label: 'sr-only', valueText: 'sr-only' }"
            />
            <div
              id="team"
              class="mt-5 flex items-center gap-3 border-t border-neutral-border-subtle pt-4"
            >
              <UIAvatar name="Camille Laurent" letters-only size="sm" aria-hidden="true" />
              <span class="min-w-0 flex-1">
                <span class="txt-caption block text-neutral-text">Camille Laurent</span>
                <span class="txt-caption block text-neutral-text-muted"
                  >Responsable du trimestre</span
                >
              </span>
              <UIButton
                size="sm"
                variant="ghost"
                intent="neutral"
                text="Profil"
                @click="viewProfile"
              />
            </div>
          </UICardBase>
        </section>

        <section id="projects" class="flex min-w-0 flex-col gap-3" aria-labelledby="projects-title">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="projects-title" class="txt-h6 text-neutral-text">Projets récents</h2>
              <p class="txt-caption mt-1 text-neutral-text-subtle">
                Suivi et accès rapide aux projets de votre espace.
              </p>
            </div>
            <label class="flex w-full flex-col gap-2 txt-caption text-primary-text sm:w-64">
              Rechercher un projet
              <UIFormSearchInput
                v-model="query"
                :debounce="0"
                placeholder="Rechercher un projet…"
                :ui="{ root: 'w-full' }"
              />
            </label>
          </div>
          <UISegmentGroup
            v-model="projectFilter"
            :options="projectFilterOptions"
            :ui="{ root: 'max-w-full flex-wrap' }"
            intent="neutral"
            aria-label="Filtrer les projets"
            size="sm"
            variant="pill-subtle"
          />
          <div class="min-w-0 overflow-x-auto rounded-sm border border-neutral-border-subtle">
            <UITable
              :data="visibleProjects"
              :columns="columns"
              :empty="'Aucun projet ne correspond à cette recherche.'"
              :ui="{ caption: 'sr-only' }"
              caption="Liste des projets récents"
              sticky="header"
              class="min-w-[42rem]"
            />
          </div>
          <p v-if="announcement" role="status" class="txt-caption text-neutral-text-subtle">
            {{ announcement }}
          </p>
        </section>
      </div>
    </div>
  </main>
</template>
