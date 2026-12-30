<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
import UIPaginationRoot from '~ui/app/components/Pagination/Root.vue'
import UIPaginationNextTrigger from '~ui/app/components/Pagination/NextTrigger.vue'
import UIPaginationPageTrigger from '~ui/app/components/Pagination/PageTrigger.vue'
import UIPaginationPrevTrigger from '~ui/app/components/Pagination/PrevTrigger.vue'

interface Order {
  customer: string
  id: string
  item: string
  status: 'Delivered' | 'Processing' | 'Refunded'
  total: number
  date: string
}

const orders: readonly Order[] = [
  {
    customer: 'Maya Chen',
    date: 'Today, 10:42',
    id: 'OD-2048',
    item: 'Studio headphones',
    status: 'Delivered',
    total: 189,
  },
  {
    customer: 'Noah Williams',
    date: 'Today, 09:18',
    id: 'OD-2047',
    item: 'Field recorder',
    status: 'Processing',
    total: 329,
  },
  {
    customer: 'Amara Okafor',
    date: 'Yesterday',
    id: 'OD-2046',
    item: 'USB-C interface',
    status: 'Delivered',
    total: 149,
  },
  {
    customer: 'Luca Moretti',
    date: 'Yesterday',
    id: 'OD-2045',
    item: 'Studio headphones',
    status: 'Refunded',
    total: 189,
  },
  {
    customer: 'Iris Park',
    date: 'Jun 17',
    id: 'OD-2044',
    item: 'Podcast microphone',
    status: 'Processing',
    total: 219,
  },
  {
    customer: 'Ethan Brooks',
    date: 'Jun 16',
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
  { detail: '3 items', name: 'apps', type: 'folder' },
  { detail: '8 items', name: 'packages', type: 'folder' },
  { detail: '5 items', name: 'infra', type: 'folder' },
  { detail: '2.4 KB', name: 'README.md', type: 'file' },
  { detail: '1.1 KB', name: 'pnpm-workspace.yaml', type: 'file' },
]
const orderQuery = shallowRef('')
const orderFilter = shallowRef<'All' | Order['status']>('All')
const orderPage = shallowRef(1)
const traceStatus = shallowRef<'All traces' | 'Errors' | 'Slow'>('All traces')
const selectedPath = shallowRef('stallning /')
const selectedRange = shallowRef<'24h' | '7d' | '30d'>('24h')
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
    if (traceStatus.value === 'Errors') return trace.status !== '200'
    if (traceStatus.value === 'Slow') return Number.parseInt(trace.duration, 10) > 500
    return true
  }),
)
const traffic = [
  { change: '+12.8%', label: 'Requests', value: '284.6k', width: '76%' },
  { change: '−8.2%', label: 'p95 latency', value: '184 ms', width: '48%' },
  { change: '−0.06%', label: 'Error rate', value: '0.42%', width: '20%' },
]

function setOrderFilter(filter: typeof orderFilter.value) {
  orderFilter.value = filter
  orderPage.value = 1
}
function setOrderQuery(query: string) {
  orderQuery.value = query
  orderPage.value = 1
}
function openRepository(name: string) {
  selectedPath.value = `stallning / ${name}`
}
</script>

<template>
  <main class="min-h-screen bg-[var(--color-primary-bg)] text-[var(--color-neutral-text)]">
    <header
      class="flex min-h-16 items-center justify-between gap-4 border-b border-[var(--color-neutral-border)] px-6 py-3 sm:px-8"
    >
      <a
        href="#overview"
        class="flex items-center gap-3 font-semibold text-[var(--color-neutral-text)] no-underline"
      >
        <span
          class="grid size-8 place-items-center rounded-lg bg-[var(--color-primary-fill)] text-xs font-bold text-white"
          >N</span
        >
        Northstar
        <span class="hidden text-xs font-normal text-[var(--color-neutral-text-muted)] sm:inline"
          >/ Data studio</span
        >
      </a>
      <nav aria-label="Main navigation" class="hidden gap-5 text-sm md:flex">
        <a href="#overview" class="text-[var(--color-neutral-text-muted)] no-underline">Overview</a>
        <a
          href="#orders"
          aria-current="page"
          class="font-medium text-[var(--color-neutral-text)] no-underline"
          >Data explorer</a
        >
        <a href="#repository" class="text-[var(--color-neutral-text-muted)] no-underline"
          >Repositories</a
        >
      </nav>
      <button
        type="button"
        aria-label="Open profile menu"
        class="grid size-9 place-items-center rounded-full border border-[var(--color-neutral-border)] bg-[var(--color-primary-bg-subtle)] text-xs font-semibold"
      >
        MC
      </button>
    </header>

    <div class="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-9">
      <section id="overview" class="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p
            class="mb-2 text-xs font-semibold tracking-[.16em] text-[var(--color-neutral-text-muted)] uppercase"
          >
            Workspace / analytics
          </p>
          <h1 class="m-0 text-2xl font-semibold tracking-tight sm:text-3xl">Data discovery</h1>
          <p class="mb-0 mt-2 max-w-2xl text-sm text-[var(--color-neutral-text-muted)]">
            Explore operational signals, recent activity, and the data behind your product.
          </p>
        </div>
        <div class="flex gap-2" aria-label="Traffic time range">
          <UIButton
            v-for="range in ['24h', '7d', '30d'] as const"
            :key="range"
            :text="range"
            size="sm"
            :intent="selectedRange === range ? 'primary' : 'neutral'"
            :variant="selectedRange === range ? 'solid' : 'outline'"
            :aria-pressed="selectedRange === range"
            @click="selectedRange = range"
          />
        </div>
      </section>

      <section aria-label="Traffic metrics" class="mb-5 grid gap-4 sm:grid-cols-3">
        <UICardBase
          v-for="metric in traffic"
          :key="metric.label"
          class="min-w-0"
          :ui="{ body: 'p-4 sm:p-5' }"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="m-0 text-sm text-[var(--color-neutral-text-muted)]">{{ metric.label }}</p>
              <p class="mb-0 mt-2 text-2xl font-semibold tracking-tight">{{ metric.value }}</p>
            </div>
            <span
              class="rounded-full bg-[var(--color-success-bg-subtle)] px-2 py-1 text-xs font-medium text-[var(--color-success-text)]"
              >{{ metric.change }}</span
            >
          </div>
          <div
            class="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--color-neutral-bg-subtle)]"
            role="img"
            :aria-label="`${metric.label} trend ${metric.width}`"
          >
            <div
              class="h-full rounded-full bg-[var(--color-primary-fill)]"
              :style="{ width: metric.width }"
            />
          </div>
        </UICardBase>
      </section>

      <div class="grid items-start gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]">
        <section id="orders" aria-labelledby="orders-heading" class="min-w-0">
          <UICardBase :ui="{ body: 'p-0' }">
            <template #header
              ><div
                class="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5"
              >
                <div>
                  <h2
                    id="orders-heading"
                    class="m-0 text-base font-semibold normal-case tracking-normal"
                  >
                    Recent orders
                  </h2>
                  <p
                    class="m-0 mt-1 text-xs font-normal normal-case tracking-normal text-[var(--color-neutral-text-muted)]"
                  >
                    {{ filteredOrders.length }} orders in this view
                  </p>
                </div>
                <UIButton
                  text="Export"
                  size="sm"
                  intent="neutral"
                  variant="outline"
                  @click="notice = 'Order export is ready'"
                /></div
            ></template>
            <div class="space-y-4 p-4 sm:p-5">
              <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label class="min-w-0 flex-1 text-xs text-[var(--color-neutral-text-muted)]">
                  Search orders
                  <UIFormSearchInput
                    :model-value="orderQuery"
                    :debounce="0"
                    placeholder="Order, customer, or item"
                    @update:model-value="setOrderQuery"
                  />
                </label>
                <div class="flex flex-wrap gap-2" aria-label="Filter orders by status">
                  <UIButton
                    v-for="filter in ['All', 'Processing', 'Delivered', 'Refunded'] as const"
                    :key="filter"
                    :text="filter"
                    size="sm"
                    :intent="orderFilter === filter ? 'primary' : 'neutral'"
                    :variant="orderFilter === filter ? 'solid' : 'outline'"
                    :aria-pressed="orderFilter === filter"
                    @click="setOrderFilter(filter)"
                  />
                </div>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full min-w-[560px] border-collapse text-left text-sm">
                  <caption class="sr-only">
                    Recent customer orders
                  </caption>
                  <thead>
                    <tr
                      class="border-b border-[var(--color-neutral-border)] text-xs text-[var(--color-neutral-text-muted)]"
                    >
                      <th scope="col" class="py-2 pr-3 font-medium">Order</th>
                      <th scope="col" class="py-2 pr-3 font-medium">Customer / item</th>
                      <th scope="col" class="py-2 pr-3 font-medium">Status</th>
                      <th scope="col" class="py-2 text-right font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="order in visibleOrders"
                      :key="order.id"
                      class="border-b border-[var(--color-neutral-border-subtle)] last:border-0"
                    >
                      <td class="py-3 pr-3 align-top">
                        <button
                          type="button"
                          class="font-mono text-xs font-semibold text-[var(--color-primary-text)] underline-offset-2 hover:underline"
                          @click="notice = `${order.id} details selected`"
                        >
                          {{ order.id }}</button
                        ><span class="mt-1 block text-xs text-[var(--color-neutral-text-muted)]">{{
                          order.date
                        }}</span>
                      </td>
                      <td class="py-3 pr-3 align-top">
                        <span class="block font-medium">{{ order.customer }}</span
                        ><span class="mt-1 block text-xs text-[var(--color-neutral-text-muted)]">{{
                          order.item
                        }}</span>
                      </td>
                      <td class="py-3 pr-3 align-top">
                        <UIBadge
                          :label="order.status"
                          size="sm"
                          variant="subtle"
                          :intent="
                            order.status === 'Refunded'
                              ? 'error'
                              : order.status === 'Processing'
                                ? 'warning'
                                : 'success'
                          "
                        />
                      </td>
                      <td class="py-3 text-right align-top font-medium">
                        ${{ order.total.toFixed(2) }}
                      </td>
                    </tr>
                    <tr v-if="visibleOrders.length === 0">
                      <td
                        colspan="4"
                        class="py-8 text-center text-sm text-[var(--color-neutral-text-muted)]"
                      >
                        No orders match your search.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div
                class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-neutral-border-subtle)] pt-3"
              >
                <p class="m-0 text-xs text-[var(--color-neutral-text-muted)]">
                  Page {{ orderPage }} of {{ orderPages }}
                </p>
                <UIPaginationRoot
                  v-model:page="orderPage"
                  :count="filteredOrders.length"
                  :page-size="pageSize"
                  :sibling-count="1"
                  aria-label="Orders pagination"
                  size="sm"
                  variant="outline"
                >
                  <UIPaginationPrevTrigger aria-label="Previous orders page" />
                  <UIPaginationPageTrigger
                    v-for="page in orderPages"
                    :key="page"
                    :value="page"
                    :aria-label="`Orders page ${page}`"
                  />
                  <UIPaginationNextTrigger aria-label="Next orders page" />
                </UIPaginationRoot>
              </div>
            </div>
          </UICardBase>
        </section>

        <div class="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-1">
          <section aria-labelledby="traces-heading" class="min-w-0">
            <UICardBase :ui="{ body: 'p-4 sm:p-5' }">
              <div class="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 id="traces-heading" class="m-0 text-base font-semibold">Trace explorer</h2>
                  <p class="m-0 mt-1 text-xs text-[var(--color-neutral-text-muted)]">
                    Production · last hour
                  </p>
                </div>
                <label class="text-xs text-[var(--color-neutral-text-muted)]"
                  >Filter traces<select
                    v-model="traceStatus"
                    class="ml-2 rounded-md border border-[var(--color-neutral-border)] bg-[var(--color-primary-bg)] px-2 py-1.5 text-[var(--color-neutral-text)]"
                  >
                    <option>All traces</option>
                    <option>Errors</option>
                    <option>Slow</option>
                  </select></label
                >
              </div>
              <div class="space-y-1">
                <button
                  v-for="trace in visibleTraces"
                  :key="trace.id"
                  type="button"
                  class="flex w-full min-w-0 items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-[var(--color-primary-bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-border)]"
                  @click="notice = `${trace.id} trace selected`"
                >
                  <span
                    class="size-2 shrink-0 rounded-full"
                    :class="
                      trace.status === '200'
                        ? 'bg-[var(--color-success-fill)]'
                        : trace.status === '500'
                          ? 'bg-[var(--color-error-fill)]'
                          : 'bg-[var(--color-warning-fill)]'
                    "
                    aria-hidden="true"
                  /><span class="min-w-0 flex-1"
                    ><span class="block truncate font-mono text-xs">{{ trace.route }}</span
                    ><span
                      class="mt-1 block truncate text-xs text-[var(--color-neutral-text-muted)]"
                      >{{ trace.service }} · {{ trace.time }}</span
                    ></span
                  ><span class="shrink-0 text-right"
                    ><span class="block text-xs font-semibold">{{ trace.status }}</span
                    ><span class="mt-1 block text-xs text-[var(--color-neutral-text-muted)]">{{
                      trace.duration
                    }}</span></span
                  >
                </button>
              </div>
              <p
                v-if="visibleTraces.length === 0"
                class="py-5 text-center text-sm text-[var(--color-neutral-text-muted)]"
              >
                No traces for this filter.
              </p>
            </UICardBase>
          </section>

          <section id="repository" aria-labelledby="repository-heading" class="min-w-0">
            <UICardBase :ui="{ body: 'p-4 sm:p-5' }">
              <div class="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 id="repository-heading" class="m-0 text-base font-semibold">
                    Repository browser
                  </h2>
                  <p
                    class="m-0 mt-1 truncate text-xs text-[var(--color-neutral-text-muted)]"
                    aria-live="polite"
                  >
                    {{ selectedPath }}
                  </p>
                </div>
                <span
                  class="rounded-md border border-[var(--color-neutral-border)] px-2 py-1 font-mono text-[10px]"
                  >main</span
                >
              </div>
              <ul
                class="m-0 list-none divide-y divide-[var(--color-neutral-border-subtle)] p-0"
                aria-label="Repository files"
              >
                <li v-for="entry in repository" :key="entry.name">
                  <button
                    type="button"
                    class="flex w-full items-center gap-3 rounded px-2 py-2 text-left hover:bg-[var(--color-primary-bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-border)]"
                    @click="openRepository(entry.type === 'folder' ? `${entry.name}/` : entry.name)"
                  >
                    <span
                      aria-hidden="true"
                      class="grid size-7 shrink-0 place-items-center rounded bg-[var(--color-primary-bg-subtle)] font-mono text-xs text-[var(--color-primary-text)]"
                      >{{ entry.type === 'folder' ? '▰' : '◇' }}</span
                    ><span class="min-w-0 flex-1 truncate text-sm font-medium">{{
                      entry.name
                    }}</span
                    ><span class="shrink-0 text-xs text-[var(--color-neutral-text-muted)]">{{
                      entry.detail
                    }}</span>
                  </button>
                </li>
              </ul>
              <div
                class="mt-3 flex items-center justify-between border-t border-[var(--color-neutral-border-subtle)] pt-3 text-xs text-[var(--color-neutral-text-muted)]"
              >
                <span>Synced 4 min ago</span
                ><button
                  type="button"
                  class="font-medium text-[var(--color-primary-text)] underline-offset-2 hover:underline"
                  @click="notice = 'Repository activity opened'"
                >
                  View activity
                </button>
              </div>
            </UICardBase>
          </section>
        </div>
      </div>
      <p class="sr-only" role="status" aria-live="polite">{{ notice }}</p>
    </div>
  </main>
</template>
