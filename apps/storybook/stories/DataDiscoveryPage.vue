<script setup lang="ts">
import { computed, h, shallowRef } from 'vue'

import UIAvatar from '~ui/app/components/Avatar/index.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import type { SelectItem } from '~ui/app/components/Form/Select/index.vue'
import UILink from '~ui/app/components/Link.vue'
import UIMenu from '~ui/app/components/Menu/index.vue'
import type { MenuListEntry } from '~ui/app/components/Menu/index.vue'
import UIPaginationNextTrigger from '~ui/app/components/Pagination/NextTrigger.vue'
import UIPaginationPageTrigger from '~ui/app/components/Pagination/PageTrigger.vue'
import UIPaginationPrevTrigger from '~ui/app/components/Pagination/PrevTrigger.vue'
import UIPaginationRoot from '~ui/app/components/Pagination/Root.vue'
import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'
import UITable from '~ui/app/components/Table/index.vue'
import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

interface Order {
  customer: string
  date: string
  id: string
  item: string
  status: 'Delivered' | 'Processing' | 'Refunded'
  total: number
}

type OrderFilter = 'All' | Order['status']
type TrafficRange = '24h' | '7d' | '30d'

const orders: readonly Order[] = [
  {
    customer: 'Maya Chen',
    date: 'Aujourd’hui, 10:42',
    id: 'OD-2048',
    item: 'Studio headphones',
    status: 'Delivered',
    total: 189,
  },
  {
    customer: 'Noah Williams',
    date: 'Aujourd’hui, 09:18',
    id: 'OD-2047',
    item: 'Field recorder',
    status: 'Processing',
    total: 329,
  },
  {
    customer: 'Amara Okafor',
    date: 'Hier',
    id: 'OD-2046',
    item: 'USB-C interface',
    status: 'Delivered',
    total: 149,
  },
  {
    customer: 'Luca Moretti',
    date: 'Hier',
    id: 'OD-2045',
    item: 'Studio headphones',
    status: 'Refunded',
    total: 189,
  },
  {
    customer: 'Iris Park',
    date: '17 juin',
    id: 'OD-2044',
    item: 'Podcast microphone',
    status: 'Processing',
    total: 219,
  },
  {
    customer: 'Ethan Brooks',
    date: '16 juin',
    id: 'OD-2043',
    item: 'Field recorder',
    status: 'Delivered',
    total: 329,
  },
]
const traceRows = [
  {
    duration: '842 ms',
    id: 'tr_8f31c4a2',
    route: 'POST /v1/checkout/confirm',
    service: 'checkout-api',
    status: '500',
    time: '14:32:08',
  },
  {
    duration: '96 ms',
    id: 'tr_7b20d19e',
    route: 'GET /v2/catalog/items',
    service: 'catalog-api',
    status: '200',
    time: '14:31:54',
  },
  {
    duration: '51 ms',
    id: 'tr_a5c02e11',
    route: 'POST /oauth/token',
    service: 'identity-edge',
    status: '429',
    time: '14:31:41',
  },
]
const repository = [
  { detail: '3 éléments', name: 'apps', type: 'folder' },
  { detail: '8 éléments', name: 'packages', type: 'folder' },
  { detail: '5 éléments', name: 'infra', type: 'folder' },
  { detail: '2.4 KB', name: 'README.md', type: 'file' },
  { detail: '1.1 KB', name: 'pnpm-workspace.yaml', type: 'file' },
]
const orderFilterOptions = [
  { label: 'Toutes', value: 'All' },
  { label: 'En cours', value: 'Processing' },
  { label: 'Livrée', value: 'Delivered' },
  { label: 'Remboursée', value: 'Refunded' },
] satisfies { label: string; value: OrderFilter }[]
const rangeOptions = [
  { label: '24 h', value: '24h' },
  { label: '7 jours', value: '7d' },
  { label: '30 jours', value: '30d' },
] satisfies { label: string; value: TrafficRange }[]
const traceFilterOptions: SelectItem[] = [
  { label: 'Toutes les traces', value: 'All traces' },
  { label: 'Erreurs', value: 'Errors' },
  { label: 'Lentes', value: 'Slow' },
]
const statusIntent = {
  Delivered: 'success',
  Processing: 'warning',
  Refunded: 'error',
} as const satisfies Record<Order['status'], 'success' | 'warning' | 'error'>
const orderStatusLabels: Record<Order['status'], string> = {
  Delivered: 'Livrée',
  Processing: 'En cours',
  Refunded: 'Remboursée',
}
const orderQuery = shallowRef('')
const orderFilter = shallowRef<OrderFilter>('All')
const orderPage = shallowRef(1)
const traceStatus = shallowRef<string[]>(['All traces'])
const selectedPath = shallowRef('stallning /')
const selectedRange = shallowRef<TrafficRange>('24h')
const notice = shallowRef('')
const pageSize = 3
const filteredOrders = computed(() => {
  const query = orderQuery.value.trim().toLocaleLowerCase()
  return orders.filter(
    (order) =>
      (orderFilter.value === 'All' || order.status === orderFilter.value) &&
      (!query || `${order.id} ${order.customer} ${order.item}`.toLocaleLowerCase().includes(query)),
  )
})
const visibleOrders = computed(() =>
  filteredOrders.value.slice((orderPage.value - 1) * pageSize, orderPage.value * pageSize),
)
const orderPages = computed(() => Math.max(1, Math.ceil(filteredOrders.value.length / pageSize)))
const visibleTraces = computed(() =>
  traceRows.filter((trace) => {
    const [filter] = traceStatus.value
    if (filter === 'Errors') return trace.status !== '200'
    if (filter === 'Slow') return Number.parseInt(trace.duration, 10) > 500
    return true
  }),
)
const traffic = [
  { change: '+12.8%', label: 'Requêtes', value: '284.6k', width: '76%' },
  { change: '−8.2%', label: 'Latence p95', value: '184 ms', width: '48%' },
  { change: '−0.06%', label: 'Taux d’erreur', value: '0.42%', width: '20%' },
]
const profileMenuItems: MenuListEntry[] = [
  {
    label: 'Profil',
    onSelect: () => {
      notice.value = 'Profil ouvert'
    },
    type: 'item',
    value: 'profile',
  },
  {
    label: 'Paramètres de l’espace de travail',
    onSelect: () => {
      notice.value = 'Paramètres de l’espace de travail ouverts'
    },
    type: 'item',
    value: 'settings',
  },
  { type: 'separator' },
  {
    customClass: 'text-error-text data-[highlighted]:bg-error-fill-subtle-hover',
    label: 'Se déconnecter',
    onSelect: () => {
      notice.value = 'Déconnexion demandée'
    },
    type: 'item',
    value: 'sign-out',
  },
]
const orderColumns: UITableColumn<Order>[] = [
  {
    accessorKey: 'id',
    cell: ({ row }) =>
      h('div', { class: 'flex flex-col items-start' }, [
        h(
          UIButton,
          {
            class:
              'h-auto min-h-6 justify-start px-1 py-0 txt-mono-caption font-semibold text-primary-text underline-offset-2 hover:bg-transparent hover:underline',
            intent: 'primary',
            onClick: () => {
              notice.value = `${row.original.id} : détails sélectionnés`
            },
            size: 'sm',
            type: 'button',
            variant: 'ghost',
          },
          { default: () => row.original.id },
        ),
        h('span', { class: 'mt-1 block txt-caption text-neutral-text-subtle' }, row.original.date),
      ]),
    header: 'Commande',
  },
  {
    accessorKey: 'customer',
    cell: ({ row }) =>
      h('div', { class: 'flex flex-col' }, [
        h('span', { class: 'block font-medium text-neutral-text' }, row.original.customer),
        h('span', { class: 'mt-1 block txt-caption text-neutral-text-subtle' }, row.original.item),
      ]),
    header: 'Client / article',
  },
  {
    accessorKey: 'status',
    cell: ({ row }) =>
      h(UIBadge, {
        intent: statusIntent[row.original.status],
        label: orderStatusLabels[row.original.status],
        size: 'sm',
        variant: 'subtle',
      }),
    header: 'Statut',
  },
  {
    accessorKey: 'total',
    cell: ({ row }) => `$${row.original.total.toFixed(2)}`,
    header: 'Total',
    meta: { class: { td: 'text-right font-medium text-neutral-text', th: 'text-right' } },
  },
]

function setOrderFilter(filter: string | undefined) {
  if (
    filter !== 'All' &&
    filter !== 'Processing' &&
    filter !== 'Delivered' &&
    filter !== 'Refunded'
  ) {
    return
  }
  orderFilter.value = filter
  orderPage.value = 1
}
function setOrderQuery(query: string) {
  orderQuery.value = query
  orderPage.value = 1
}
function selectRange(range: string | undefined) {
  if (range !== '24h' && range !== '7d' && range !== '30d') return
  selectedRange.value = range
}
function deltaIntent(change: string): 'success' | 'error' {
  return change.startsWith('+') ? 'success' : 'error'
}
function openRepository(name: string) {
  selectedPath.value = `stallning / ${name}`
}
</script>

<template>
  <main
    class="min-h-screen bg-primary-bg txt-label text-neutral-text"
    aria-labelledby="data-discovery-title"
  >
    <header
      class="flex min-h-16 items-center justify-between gap-4 border-b border-neutral-border px-4 py-3 sm:px-8"
    >
      <UILink
        to="#overview"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'flex min-h-6 items-center gap-3 font-semibold text-neutral-text no-underline hover:no-underline',
        }"
      >
        <span
          class="grid size-8 place-items-center rounded-lg bg-primary-fill txt-caption font-bold text-primary-on-fill"
          aria-hidden="true"
          >N</span
        >
        Northstar
        <span class="hidden txt-caption font-normal text-neutral-text-subtle sm:inline"
          >/ Studio de données</span
        >
      </UILink>
      <nav aria-label="Navigation principale" class="hidden gap-5 txt-label md:flex">
        <UILink
          to="#overview"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'inline-flex min-h-6 items-center text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Vue d’ensemble</UILink
        >
        <UILink
          to="#orders"
          intent="neutral"
          variant="ghost"
          aria-current="page"
          :ui="{
            root: 'inline-flex min-h-6 items-center font-medium text-neutral-text no-underline hover:no-underline',
          }"
          >Explorateur de données</UILink
        >
        <UILink
          to="#repository"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'inline-flex min-h-6 items-center text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Dépôts</UILink
        >
      </nav>
      <UIMenu
        :items="profileMenuItems"
        :show-indicator="false"
        :portalled="false"
        :positioning="{ placement: 'bottom-end', gutter: 8 }"
        :ui="{ trigger: 'rounded-full' }"
      >
        <template #trigger>
          <UIAvatar name="Maya Chen" letters-only size="sm" intent="primary" aria-hidden="true" />
          <span class="sr-only">Ouvrir le menu du profil</span>
        </template>
      </UIMenu>
    </header>

    <div class="mx-auto w-full max-w-7xl px-4 py-6 sm:px-8 sm:py-9">
      <section id="overview" class="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="m-0 txt-overline text-neutral-text-subtle">Espace de travail / analytique</p>
          <h1 id="data-discovery-title" class="m-0 mt-2 txt-h4">Exploration des données</h1>
          <p class="m-0 mt-2 max-w-2xl txt-label text-neutral-text-subtle">
            Explorez les signaux opérationnels, l’activité récente et les données derrière votre
            produit.
          </p>
        </div>
        <div class="min-w-0 max-w-full overflow-x-auto pt-0.5">
          <UISegmentGroup
            :model-value="selectedRange"
            :options="rangeOptions"
            aria-label="Période du trafic"
            intent="neutral"
            variant="pill-subtle"
            size="sm"
            @update:model-value="selectRange"
          />
        </div>
      </section>

      <section aria-label="Indicateurs de trafic" class="mb-5 grid gap-4 sm:grid-cols-3">
        <UICardBase
          v-for="metric in traffic"
          :key="metric.label"
          intent="neutral"
          :ui="{ root: 'min-w-0', body: 'p-4 sm:p-5' }"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="m-0 txt-caption text-neutral-text-subtle">{{ metric.label }}</p>
              <p class="m-0 mt-2 txt-numeric txt-h5 text-neutral-text">{{ metric.value }}</p>
            </div>
            <UIBadge
              :label="metric.change"
              :intent="deltaIntent(metric.change)"
              size="sm"
              variant="subtle"
            />
          </div>
          <div
            class="mt-4 h-1.5 overflow-hidden rounded-full bg-neutral-bg-subtle"
            role="img"
            :aria-label="`${metric.label} · tendance : ${metric.width} de l’échelle`"
          >
            <div class="h-full rounded-full bg-primary-fill" :style="{ width: metric.width }" />
          </div>
        </UICardBase>
      </section>

      <div class="grid items-start gap-5 xl:grid-cols-3">
        <section id="orders" aria-labelledby="orders-heading" class="min-w-0 xl:col-span-2">
          <UICardBase intent="neutral" :ui="{ body: 'p-0' }">
            <div
              class="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-border-subtle px-4 py-3 sm:px-5"
            >
              <div>
                <h2 id="orders-heading" class="m-0 txt-h6 text-neutral-text">Commandes récentes</h2>
                <p class="m-0 mt-1 txt-caption text-neutral-text-subtle">
                  {{ filteredOrders.length }} commandes dans cette vue
                </p>
              </div>
              <UIButton
                text="Exporter"
                size="sm"
                intent="neutral"
                variant="subtle"
                @click="notice = 'L’export des commandes est prêt.'"
              />
            </div>
            <div class="space-y-4 p-4 sm:p-5">
              <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div class="min-w-0 flex-1">
                  <UIFormSearchInput
                    :model-value="orderQuery"
                    label="Rechercher des commandes"
                    :debounce="0"
                    placeholder="Commande, client ou article"
                    size="sm"
                    @update:model-value="setOrderQuery"
                  />
                </div>
                <div class="min-w-0 max-w-full overflow-x-auto pt-0.5 sm:shrink-0">
                  <UISegmentGroup
                    :model-value="orderFilter"
                    :options="orderFilterOptions"
                    aria-label="Filtrer les commandes par statut"
                    intent="neutral"
                    variant="pill-subtle"
                    size="sm"
                    @update:model-value="setOrderFilter"
                  />
                </div>
              </div>
              <UITable
                :data="visibleOrders"
                :columns="orderColumns"
                caption="Commandes clients récentes"
                empty="Aucune commande ne correspond à votre recherche."
                role="region"
                tabindex="0"
                aria-label="Commandes clients récentes"
                :ui="{ caption: 'sr-only', base: 'min-w-[35rem]' }"
              />
              <div
                class="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-border-subtle pt-3"
              >
                <p class="m-0 txt-caption text-neutral-text-subtle">
                  Page {{ orderPage }} sur {{ orderPages }}
                </p>
                <UIPaginationRoot
                  v-model:page="orderPage"
                  :count="filteredOrders.length"
                  :page-size="pageSize"
                  :sibling-count="1"
                  aria-label="Pagination des commandes"
                  size="sm"
                >
                  <UIPaginationPrevTrigger aria-label="Page précédente des commandes" />
                  <UIPaginationPageTrigger
                    v-for="page in orderPages"
                    :key="page"
                    :value="page"
                    :aria-label="`Page ${page} des commandes`"
                  />
                  <UIPaginationNextTrigger aria-label="Page suivante des commandes" />
                </UIPaginationRoot>
              </div>
            </div>
          </UICardBase>
        </section>

        <div class="grid min-w-0 gap-5 sm:grid-cols-2 xl:col-span-1 xl:grid-cols-1">
          <section aria-labelledby="traces-heading" class="min-w-0">
            <UICardBase intent="neutral" :ui="{ body: 'p-4 sm:p-5' }">
              <div class="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 id="traces-heading" class="m-0 txt-h6 text-neutral-text">
                    Explorateur de traces
                  </h2>
                  <p class="m-0 mt-1 txt-caption text-neutral-text-subtle">
                    Production · dernière heure
                  </p>
                </div>
                <div class="flex w-full min-w-0 flex-col gap-2 sm:w-40">
                  <label
                    id="trace-filter-label"
                    class="txt-caption text-primary-text"
                    for="trace-filter-trigger"
                    >Filtrer les traces</label
                  >
                  <UIFormSelect
                    id="trace-filter"
                    v-model="traceStatus"
                    :items="traceFilterOptions"
                    :ids="{ label: 'trace-filter-label', trigger: 'trace-filter-trigger' }"
                    :show-clear="false"
                    size="sm"
                    :portalled="false"
                  />
                </div>
              </div>
              <ul class="m-0 list-none space-y-1 p-0" aria-label="Traces récentes">
                <li v-for="trace in visibleTraces" :key="trace.id">
                  <UIButton
                    type="button"
                    variant="ghost"
                    intent="neutral"
                    size="sm"
                    class="h-auto min-h-11 w-full justify-start gap-3 rounded-xs px-2 py-2 text-left text-neutral-text hover:bg-primary-bg-subtle hover:text-neutral-text"
                    @click="notice = `${trace.id} : trace sélectionnée`"
                  >
                    <span
                      class="size-2 shrink-0 rounded-full"
                      :class="
                        trace.status === '200'
                          ? 'bg-success-fill'
                          : trace.status === '500'
                            ? 'bg-error-fill'
                            : 'bg-warning-fill'
                      "
                      aria-hidden="true"
                    />
                    <span class="min-w-0 flex-1">
                      <span class="block truncate txt-mono-caption">{{ trace.route }}</span>
                      <span class="mt-1 block truncate txt-caption text-neutral-text-subtle">
                        {{ trace.service }} · {{ trace.time }}
                      </span>
                    </span>
                    <span class="shrink-0 text-right">
                      <span class="block txt-caption font-semibold">{{ trace.status }}</span>
                      <span class="mt-1 block txt-caption text-neutral-text-subtle">
                        {{ trace.duration }}
                      </span>
                    </span>
                  </UIButton>
                </li>
              </ul>
              <p
                v-if="visibleTraces.length === 0"
                class="m-0 py-5 text-center txt-caption text-neutral-text-subtle"
              >
                Aucune trace pour ce filtre.
              </p>
            </UICardBase>
          </section>

          <section id="repository" aria-labelledby="repository-heading" class="min-w-0">
            <UICardBase intent="neutral" :ui="{ body: 'p-4 sm:p-5' }">
              <div class="mb-4 flex items-center justify-between gap-3">
                <div class="min-w-0">
                  <h2 id="repository-heading" class="m-0 txt-h6 text-neutral-text">
                    Explorateur de dépôt
                  </h2>
                  <p
                    class="m-0 mt-1 truncate txt-caption text-neutral-text-subtle"
                    aria-live="polite"
                  >
                    {{ selectedPath }}
                  </p>
                </div>
                <UIBadge
                  label="main"
                  intent="neutral"
                  variant="subtle"
                  size="sm"
                  :ui="{ label: 'txt-mono-caption' }"
                />
              </div>
              <ul
                class="m-0 list-none divide-y divide-neutral-border-subtle p-0"
                aria-label="Fichiers du dépôt"
              >
                <li v-for="entry in repository" :key="entry.name">
                  <UIButton
                    type="button"
                    variant="ghost"
                    intent="neutral"
                    size="sm"
                    class="h-auto min-h-11 w-full justify-start gap-3 rounded-xs px-2 py-2 text-left text-neutral-text hover:bg-primary-bg-subtle hover:text-neutral-text"
                    @click="openRepository(entry.type === 'folder' ? `${entry.name}/` : entry.name)"
                  >
                    <span
                      aria-hidden="true"
                      class="grid size-7 shrink-0 place-items-center rounded-xs bg-primary-bg-subtle text-primary-text"
                    >
                      <Icon
                        :name="entry.type === 'folder' ? 'tabler:folder' : 'tabler:file'"
                        class="size-4 shrink-0"
                      />
                    </span>
                    <span class="min-w-0 flex-1 truncate txt-label font-medium">
                      {{ entry.name }}
                    </span>
                    <span class="shrink-0 txt-caption text-neutral-text-subtle">
                      {{ entry.detail }}
                    </span>
                  </UIButton>
                </li>
              </ul>
              <div
                class="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-border-subtle pt-3 txt-caption text-neutral-text-subtle"
              >
                <span>Synchronisé il y a 4 min</span>
                <UIButton
                  type="button"
                  variant="ghost"
                  intent="primary"
                  size="sm"
                  class="h-auto min-h-6 px-1 py-0 txt-caption font-medium text-primary-text underline-offset-2 hover:bg-transparent hover:underline"
                  @click="notice = 'L’activité du dépôt est ouverte.'"
                >
                  Voir l’activité
                </UIButton>
              </div>
            </UICardBase>
          </section>
        </div>
      </div>
      <p class="sr-only" role="status" aria-live="polite">{{ notice }}</p>
    </div>
  </main>
</template>
