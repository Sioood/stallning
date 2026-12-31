<script setup lang="ts">
import { computed, h, shallowRef, watch } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIAvatar from '~ui/app/components/Avatar/index.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
import UILink from '~ui/app/components/Link.vue'
import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'
import UITable from '~ui/app/components/Table/index.vue'
import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

type PageState = 'ready' | 'loading' | 'empty' | 'error'
type Range = '24h' | '7d' | '30d'
type TraceTone = 'error' | 'success' | 'warning'

interface PeriodMetrics {
  activeServices: number
  errorDelta: string
  errorRate: string
  errorTrendPath: string
  latencyDelta: string
  latencyP95: string
  latencyTrendPath: string
  totalTraces: string
  traceDelta: string
  traceTrend: readonly number[]
}

interface TraceTemplate {
  code: string
  duration: string
  id: string
  latency: number
  operation: string
  service: string
  status: string
  timeByRange: Record<Range, string>
  tone: TraceTone
}

type TraceRow = Omit<TraceTemplate, 'timeByRange'> & { time: string }

interface PeriodSnapshot {
  metrics: PeriodMetrics
  signalChart: string
  signalSummary: string
  traces: readonly TraceRow[]
}

type MetricTrend =
  | { label: string; type: 'bars'; values: readonly number[] }
  | { label: string; path: string; titleId: string; type: 'line' }
  | { count: number; label: string; type: 'service-bars' }

interface MetricCard {
  delta: string
  deltaNote?: string
  glyph: string
  glyphTone?: 'error'
  id: string
  label: string
  trend: MetricTrend
  unit?: string
  value: string
}

interface ServiceTile {
  glyph: string
  label: string
  name: string
  percent: string
  status: 'degraded' | 'operational'
}

const props = withDefaults(defineProps<{ state?: PageState; traceHref?: string }>(), {
  state: 'ready',
  traceHref: undefined,
})
const pageState = shallowRef<PageState>(props.state)
const query = shallowRef('')
const range = shallowRef<Range>('7d')
const rangeLabels: Record<Range, string> = {
  '7d': '7 jours',
  '24h': '24 h',
  '30d': '30 jours',
}
const rangeLabel = computed(() => rangeLabels[range.value])
const rangeOptions = [
  { label: '24 h', value: '24h' },
  { label: '7 jours', value: '7d' },
  { label: '30 jours', value: '30d' },
] satisfies { label: string; value: Range }[]
const stateOptions = [
  { label: 'Données', value: 'ready' },
  { label: 'Chargement', value: 'loading' },
  { label: 'Vide', value: 'empty' },
  { label: 'Erreur', value: 'error' },
] satisfies { label: string; value: PageState }[]
const statusIntent = {
  error: 'error',
  success: 'success',
  warning: 'warning',
} as const satisfies Record<TraceTone, 'error' | 'success' | 'warning'>
const services: readonly ServiceTile[] = [
  {
    glyph: '$',
    label: 'API de paiement',
    name: 'checkout-api',
    percent: '99,58 %',
    status: 'degraded',
  },
  {
    glyph: 'id',
    label: 'Identité',
    name: 'identity-edge',
    percent: '100 %',
    status: 'operational',
  },
  {
    glyph: '::',
    label: 'Catalogue',
    name: 'catalog-worker',
    percent: '99,99 %',
    status: 'operational',
  },
]
const activeService = shallowRef('Tous les services')
const announcement = shallowRef('')

watch(
  () => props.state,
  (state) => {
    pageState.value = state
  },
)

const traceTemplates: readonly TraceTemplate[] = [
  {
    code: '500',
    duration: '842 ms',
    id: 'tr_8f31c4a2',
    latency: 842,
    operation: 'POST /v1/checkout/confirm',
    service: 'checkout-api',
    status: 'Erreur',
    timeByRange: {
      '7d': '18 juin · 14:32:08',
      '24h': '18 juin · 14:32:08',
      '30d': '18 juin · 14:32:08',
    },
    tone: 'error',
  },
  {
    code: '200',
    duration: '96 ms',
    id: 'tr_7b20d19e',
    latency: 96,
    operation: 'POST /oauth/token',
    service: 'identity-edge',
    status: 'OK',
    timeByRange: {
      '7d': '17 juin · 09:51:18',
      '24h': '18 juin · 14:31:51',
      '30d': '14 juin · 09:51:18',
    },
    tone: 'success',
  },
  {
    code: '200',
    duration: '214 ms',
    id: 'tr_6a09f87d',
    latency: 214,
    operation: 'GET /v2/items?region=north',
    service: 'catalog-worker',
    status: 'OK',
    timeByRange: {
      '7d': '16 juin · 18:44:02',
      '24h': '18 juin · 14:31:44',
      '30d': '10 juin · 18:44:02',
    },
    tone: 'success',
  },
  {
    code: '200',
    duration: '1.8 s',
    id: 'tr_5d91e62b',
    latency: 1800,
    operation: 'POST /v1/checkout/confirm',
    service: 'checkout-api',
    status: 'Lent',
    timeByRange: {
      '7d': '15 juin · 14:30:19',
      '24h': '18 juin · 14:30:19',
      '30d': '03 juin · 14:30:19',
    },
    tone: 'warning',
  },
  {
    code: '202',
    duration: '328 ms',
    id: 'tr_4c83a10f',
    latency: 328,
    operation: 'PUT /internal/index/rebuild',
    service: 'search-indexer',
    status: 'OK',
    timeByRange: {
      '7d': '13 juin · 11:03:15',
      '24h': '18 juin · 14:28:03',
      '30d': '28 mai · 11:03:15',
    },
    tone: 'success',
  },
  {
    code: '200',
    duration: '121 ms',
    id: 'tr_3b74e99c',
    latency: 121,
    operation: 'GET /v1/profile/preferences?locale=fr-FR&include=workspace,security,notifications',
    service: 'identity-edge',
    status: 'OK',
    timeByRange: {
      '7d': '11 juin · 08:57:04',
      '24h': '18 juin · 14:26:57',
      '30d': '21 mai · 08:57:04',
    },
    tone: 'success',
  },
]

function createPeriodTraces(period: Range): TraceRow[] {
  return traceTemplates.map(({ timeByRange, ...trace }) => ({
    ...trace,
    id: period === '7d' ? trace.id : `tr_${period}_${trace.id.slice(3)}`,
    time: timeByRange[period],
  }))
}

const periodData: Record<Range, PeriodSnapshot> = {
  '7d': {
    metrics: {
      activeServices: 12,
      errorDelta: '−0,18 pt',
      errorRate: '0,42',
      errorTrendPath: 'M1 8 L20 12 L39 11 L58 18 L77 14 L96 22 L115 18 L134 24 L159 21',
      latencyDelta: '−12 ms',
      latencyP95: '184',
      latencyTrendPath: 'M1 19 L20 16 L39 21 L58 12 L77 15 L96 11 L115 14 L134 8 L159 12',
      totalTraces: '28 491',
      traceDelta: '+8,2 %',
      traceTrend: [34, 47, 42, 68, 58, 76, 64, 90],
    },
    signalChart: `+-------------------------------+
|  .   .     .  .   .            |
|    .   .--'  '-.   .           |
|  .   .'        '---.  .        |
+-------------------------------+`,
    signalSummary: 'stable, avec un pic le 17 juin',
    traces: createPeriodTraces('7d'),
  },
  '24h': {
    metrics: {
      activeServices: 12,
      errorDelta: '−0,11 pt',
      errorRate: '0,31',
      errorTrendPath: 'M1 22 L20 19 L39 21 L58 12 L77 15 L96 10 L115 13 L134 7 L159 9',
      latencyDelta: '−8 ms',
      latencyP95: '176',
      latencyTrendPath: 'M1 20 L20 18 L39 21 L58 13 L77 15 L96 11 L115 14 L134 8 L159 10',
      totalTraces: '4 208',
      traceDelta: '+4,1 %',
      traceTrend: [22, 38, 48, 71, 63, 53, 78, 64],
    },
    signalChart: `+-------------------------------+
|  .   .   .   .   .   .         |
|    .  . .---.   .  .           |
|  .    /      /____.            |
+-------------------------------+`,
    signalSummary: 'stable, avec un pic à 14:30',
    traces: createPeriodTraces('24h'),
  },
  '30d': {
    metrics: {
      activeServices: 12,
      errorDelta: '−0,07 pt',
      errorRate: '0,48',
      errorTrendPath: 'M1 24 L20 22 L39 16 L58 18 L77 12 L96 15 L115 10 L134 13 L159 7',
      latencyDelta: '−5 ms',
      latencyP95: '191',
      latencyTrendPath: 'M1 24 L20 20 L39 22 L58 17 L77 19 L96 13 L115 16 L134 11 L159 8',
      totalTraces: '112 480',
      traceDelta: '+6,1 %',
      traceTrend: [52, 48, 65, 59, 72, 68, 81, 74],
    },
    signalChart: `+-------------------------------+
|  .---.   .  .     .            |
| /     /_/  .    .--.           |
|                 /____.         |
+-------------------------------+`,
    signalSummary: 'en amélioration, avec un pic le 3 juin',
    traces: createPeriodTraces('30d'),
  },
}

const selectedPeriod = computed(() => periodData[range.value])

const filteredTraces = computed(() => {
  const normalized = query.value.trim().toLocaleLowerCase('fr-FR')
  return selectedPeriod.value.traces.filter((trace) => {
    const matchesText =
      !normalized ||
      `${trace.id} ${trace.operation} ${trace.service}`
        .toLocaleLowerCase('fr-FR')
        .includes(normalized)
    const matchesService =
      activeService.value === 'Tous les services' || trace.service === activeService.value
    return matchesText && matchesService
  })
})

const visibleTraces = computed(() => (pageState.value === 'ready' ? filteredTraces.value : []))

const metricCards = computed<readonly MetricCard[]>(() => {
  const { metrics } = selectedPeriod.value
  return [
    {
      delta: metrics.traceDelta,
      deltaNote: 'vs période précédente',
      glyph: '[ ]',
      id: 'traces',
      label: 'Traces au total',
      trend: {
        label: 'Tendance des traces sur la période sélectionnée',
        type: 'bars',
        values: metrics.traceTrend,
      },
      value: metrics.totalTraces,
    },
    {
      delta: metrics.errorDelta,
      deltaNote: 'vs période précédente',
      glyph: '[!]',
      glyphTone: 'error',
      id: 'errors',
      label: 'Taux d’erreur',
      trend: {
        label: `Taux d’erreur sur ${rangeLabel.value}`,
        path: metrics.errorTrendPath,
        titleId: 'error-trend-title',
        type: 'line',
      },
      unit: '%',
      value: metrics.errorRate,
    },
    {
      delta: metrics.latencyDelta,
      deltaNote: 'vs période précédente',
      glyph: '[ms]',
      id: 'latency',
      label: 'Latence p95',
      trend: {
        label: `Latence p95 sur ${rangeLabel.value}`,
        path: metrics.latencyTrendPath,
        titleId: 'latency-trend-title',
        type: 'line',
      },
      unit: 'ms',
      value: metrics.latencyP95,
    },
    {
      delta: 'Tous opérationnels',
      glyph: '[+]',
      id: 'services',
      label: 'Services actifs',
      trend: {
        count: metrics.activeServices,
        label: `${metrics.activeServices} services opérationnels`,
        type: 'service-bars',
      },
      unit: '/ 12',
      value: String(metrics.activeServices),
    },
  ]
})

const tableCaption = computed(() =>
  props.traceHref
    ? 'Traces récentes, filtrées localement. Les liens ouvrent le détail de démonstration.'
    : 'Traces récentes, filtrées localement.',
)

function setState(state: PageState) {
  pageState.value = state
  announcement.value =
    state === 'error'
      ? 'Les données ne sont pas disponibles. Vous pouvez réessayer.'
      : `Affichage : ${state === 'ready' ? 'données de démonstration' : state}`
}

function selectState(value: string | undefined) {
  if (value === 'ready' || value === 'loading' || value === 'empty' || value === 'error') {
    setState(value)
  }
}

function selectRange(value: string | undefined) {
  if (value !== '24h' && value !== '7d' && value !== '30d') return
  range.value = value
  announcement.value = `Période sélectionnée : ${rangeLabels[value]}`
}

function toggleService(name: string) {
  activeService.value = activeService.value === name ? 'Tous les services' : name
  announcement.value = `Filtre service : ${activeService.value}`
}

function clearFilters() {
  query.value = ''
  activeService.value = 'Tous les services'
  pageState.value = 'ready'
  announcement.value = 'Filtres effacés'
}

function filterService(name: string) {
  activeService.value = name
  announcement.value = `Filtre service : ${name}`
}

const traceColumns = computed<UITableColumn<TraceRow>[]>(() => {
  const href = props.traceHref
  return [
    {
      accessorKey: 'operation',
      cell: ({ row }) =>
        h('div', { class: 'flex min-w-0 flex-col' }, [
          href
            ? h(
                UILink,
                {
                  intent: 'neutral',
                  title: row.original.operation,
                  to: href,
                  ui: { root: 'block max-w-md truncate text-neutral-text underline-offset-2' },
                },
                () => row.original.operation,
              )
            : h(
                'span',
                { class: 'block max-w-md truncate text-neutral-text' },
                row.original.operation,
              ),
          h('small', { class: 'txt-mono-caption text-neutral-text-muted' }, row.original.id),
        ]),
      header: 'Opération',
    },
    {
      accessorKey: 'service',
      cell: ({ row }) =>
        h(
          UIButton,
          {
            class: 'txt-mono-caption text-neutral-text-subtle',
            intent: 'neutral',
            onClick: () => filterService(row.original.service),
            size: 'sm',
            variant: 'ghost',
          },
          () => row.original.service,
        ),
      header: 'Service',
    },
    { accessorKey: 'time', header: 'Date / heure' },
    { accessorKey: 'duration', header: 'Durée' },
    {
      accessorKey: 'status',
      cell: ({ row }) =>
        h(UIBadge, {
          intent: statusIntent[row.original.tone],
          label: `${row.original.status} ${row.original.code}`,
          size: 'sm',
          variant: 'subtle',
        }),
      header: 'Statut',
    },
  ]
})
</script>

<template>
  <main
    class="dash min-h-screen bg-primary-bg text-label text-neutral-text md:grid md:grid-cols-[190px_minmax(0,1fr)] lg:grid-cols-[224px_minmax(0,1fr)]"
    aria-labelledby="dash-title"
  >
    <aside
      class="rail flex flex-col border-b border-neutral-border bg-primary-bg-subtle px-3.5 py-3 md:border-r md:border-b-0 md:px-4 md:pt-6 md:pb-4"
      aria-label="Navigation principale"
    >
      <UILink
        to="#overview"
        intent="neutral"
        variant="ghost"
        aria-label="Atelier de signaux, accueil"
        :ui="{
          root: 'brand flex min-h-6 w-max items-center gap-2.5 text-neutral-text no-underline hover:no-underline',
        }"
      >
        <span
          class="grid size-9 place-items-center border border-neutral-text font-mono text-caption font-bold"
          aria-hidden="true"
          >S/</span
        >
        <span class="text-caption leading-tight tracking-wide">
          signal<br /><b class="font-bold tracking-widest uppercase">atelier</b>
        </span>
      </UILink>
      <p class="txt-overline mt-8 mb-2 ml-2 hidden text-neutral-text-muted md:block">
        ESPACE DE TRAVAIL
      </p>
      <nav class="grid grid-cols-2 gap-1 md:mt-3 md:grid-cols-1" aria-label="Sections">
        <UILink
          to="#overview"
          intent="neutral"
          variant="ghost"
          aria-current="page"
          :ui="{
            root: 'nav-link--active flex min-h-10 items-center gap-2.5 rounded-xs border border-neutral-border bg-neutral-surface px-2.5 text-caption font-medium text-neutral-text no-underline hover:no-underline',
          }"
          ><span class="w-5 font-mono text-neutral-text-muted" aria-hidden="true">[=]</span> Vue
          d’ensemble</UILink
        >
        <UILink
          to="#traces"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'flex min-h-10 items-center gap-2.5 rounded-xs border border-transparent px-2.5 text-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:text-neutral-text hover:no-underline',
          }"
          ><span class="w-5 font-mono text-neutral-text-muted" aria-hidden="true">[~]</span> Traces
          <span class="ml-auto hidden font-mono text-caption text-neutral-text-muted md:inline"
            >06</span
          ></UILink
        >
        <UILink
          to="#services"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'flex min-h-10 items-center gap-2.5 rounded-xs border border-transparent px-2.5 text-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:text-neutral-text hover:no-underline',
          }"
          ><span class="w-5 font-mono text-neutral-text-muted" aria-hidden="true">[+]</span>
          Services</UILink
        >
        <UILink
          to="#alerts"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'flex min-h-10 items-center gap-2.5 rounded-xs border border-transparent px-2.5 text-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:text-neutral-text hover:no-underline',
          }"
          ><span class="w-5 font-mono text-neutral-text-muted" aria-hidden="true">[!]</span> Alertes
          <span
            class="nav-dot ml-auto hidden size-1.5 rounded-full bg-error-text md:inline-block"
            role="img"
            aria-label="2 alertes actives"
          ></span
        ></UILink>
      </nav>
      <div
        class="mt-auto hidden items-start gap-2 border-t border-neutral-border px-1.5 pt-4 text-caption text-neutral-text-muted md:flex"
      >
        <span
          class="online-dot mt-1 inline-block size-1.5 shrink-0 rounded-full bg-success-fill"
          aria-hidden="true"
        ></span>
        <span
          >Environnement local<br /><b class="font-medium text-neutral-text"
            >démo déterministe</b
          ></span
        >
      </div>
    </aside>

    <section id="overview" class="min-w-0 overflow-x-clip">
      <header
        class="flex h-12 items-center justify-between gap-3 border-b border-neutral-border px-4 md:h-14 md:px-7"
      >
        <nav
          class="flex items-center gap-2.5 text-caption text-neutral-text-muted"
          aria-label="Fil d’Ariane"
        >
          <span>Workspace</span><span aria-hidden="true">/</span
          ><b class="font-medium text-neutral-text">Vue d’ensemble</b>
        </nav>
        <div class="flex items-center gap-3 text-caption text-neutral-text-muted md:gap-4">
          <span
            class="flex items-center gap-1.5 font-mono text-caption leading-normal text-success-text"
            ><span
              class="online-dot inline-block size-1.5 shrink-0 rounded-full bg-success-fill"
              aria-hidden="true"
            ></span>
            DONNÉES LOCALES</span
          ><UIAvatar
            name="Camille Durand"
            :letters-only="true"
            size="sm"
            role="img"
            aria-label="Profil de Camille Durand"
          />
        </div>
      </header>

      <div class="mx-auto w-full max-w-7xl px-4 pt-6 pb-4 md:px-6 md:pt-7 md:pb-5 lg:px-8 lg:pt-9">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-5">
          <div>
            <p class="txt-overline m-0 text-neutral-text-muted">
              MARDI 18 JUIN 2024 <span aria-hidden="true">·</span> 14:36 UTC
            </p>
            <h1 id="dash-title" class="txt-h4 mt-1.5 mb-1 text-neutral-text">Bonjour, Camille.</h1>
            <p class="txt-label m-0 text-neutral-text-muted">
              Voici le signal de vos services sur les dernières heures.
            </p>
          </div>
          <div class="grid justify-items-start gap-2 md:justify-items-end">
            <span id="dashboard-period-label" class="txt-overline m-0 text-neutral-text-muted"
              >PÉRIODE</span
            >
            <UISegmentGroup
              v-model="range"
              :options="rangeOptions"
              intent="neutral"
              variant="pill-subtle"
              size="sm"
              aria-labelledby="dashboard-period-label"
              @update:model-value="selectRange"
            />
          </div>
        </div>

        <figure
          class="signal-figure mx-0 mt-6 mb-4 flex flex-col items-start gap-2 border border-neutral-border bg-primary-bg-subtle px-4 py-3 md:mt-7 md:flex-row md:items-center md:justify-between md:gap-5"
        >
          <pre
            class="txt-mono-small m-0 overflow-hidden leading-tight whitespace-pre text-success-text"
            aria-hidden="true"
            >{{ selectedPeriod.signalChart }}</pre>
          <figcaption class="txt-caption text-left text-neutral-text-muted md:text-right">
            Signal {{ selectedPeriod.signalSummary }} sur
            <b class="font-semibold text-neutral-text">{{ rangeLabel }}</b
            >.
          </figcaption>
        </figure>

        <div
          class="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4"
          role="group"
          aria-label="Indicateurs de la période"
        >
          <article v-for="metric in metricCards" :key="metric.id" class="min-w-0">
            <UICardBase intent="neutral" variant="default" size="sm" :ui="{ root: 'h-full' }">
              <div
                class="flex items-center justify-between gap-2 text-caption text-neutral-text-muted"
              >
                <span>{{ metric.label }}</span>
                <span
                  class="txt-mono-small"
                  :class="
                    metric.glyphTone === 'error' ? 'text-error-text' : 'text-neutral-text-muted'
                  "
                  aria-hidden="true"
                  >{{ metric.glyph }}</span
                >
              </div>
              <strong class="txt-numeric txt-h5 mt-2 block text-neutral-text"
                >{{ metric.value
                }}<small
                  v-if="metric.unit"
                  class="txt-label font-normal tracking-normal text-neutral-text-subtle"
                >
                  {{ metric.unit }}</small
                ></strong
              >
              <p class="txt-caption mt-1.5 mb-0 text-neutral-text-muted">
                <span class="font-medium text-success-text">{{ metric.delta }}</span
                ><template v-if="metric.deltaNote"> {{ metric.deltaNote }}</template>
              </p>
              <div
                v-if="metric.trend.type === 'bars'"
                class="spark mt-2 flex h-6 items-end gap-1"
                role="img"
                :aria-label="metric.trend.label"
              >
                <i
                  v-for="(value, index) in metric.trend.values"
                  :key="`${index}-${value}`"
                  class="flex-1 bg-success-fill-subtle"
                  :style="{ height: `${value}%` }"
                ></i>
              </div>
              <div v-else-if="metric.trend.type === 'line'" class="mt-2 h-6">
                <svg
                  class="h-full w-full overflow-visible"
                  viewBox="0 0 160 30"
                  role="img"
                  :aria-labelledby="metric.trend.titleId"
                >
                  <title :id="metric.trend.titleId">{{ metric.trend.label }}</title>
                  <path
                    class="fill-none stroke-success-text-subtle [stroke-width:1.5] [vector-effect:non-scaling-stroke]"
                    :d="metric.trend.path"
                  />
                </svg>
              </div>
              <div
                v-else-if="metric.trend.type === 'service-bars'"
                class="mt-3.5 flex gap-1"
                role="img"
                :aria-label="metric.trend.label"
              >
                <i
                  v-for="n in metric.trend.count"
                  :key="n"
                  class="h-1.5 flex-1 bg-success-fill"
                ></i>
              </div>
            </UICardBase>
          </article>
        </div>

        <section id="services" class="mt-7" aria-label="État des services">
          <div
            class="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-5"
          >
            <div>
              <p class="txt-overline m-0 text-neutral-text-muted">VOTRE INFRASTRUCTURE</p>
              <h2 class="txt-h6 mt-1 mb-0 text-neutral-text">Services suivis</h2>
            </div>
            <UILink
              to="#traces"
              intent="neutral"
              :ui="{
                root: 'inline-flex min-h-6 items-center gap-1 txt-caption text-neutral-text decoration-neutral-border underline-offset-2 hover:decoration-neutral-text',
              }"
              >Explorer les traces <span aria-hidden="true">→</span></UILink
            >
          </div>
          <UICardBase intent="neutral" :ui="{ body: 'p-0' }">
            <div class="grid grid-cols-1 lg:grid-cols-3">
              <UIButton
                v-for="service in services"
                :key="service.name"
                type="button"
                variant="ghost"
                intent="neutral"
                size="sm"
                class="service-item h-auto min-h-15 w-full justify-start gap-2.5 rounded-none border-0 border-b border-neutral-border bg-neutral-surface px-3 py-2 text-left last:border-b-0 aria-pressed:bg-success-surface-subtle aria-pressed:ring-1 aria-pressed:ring-success-border-subtle aria-pressed:ring-inset lg:border-r lg:border-b-0 lg:last:border-r-0"
                :aria-pressed="activeService === service.name"
                @click="toggleService(service.name)"
              >
                <span
                  class="grid size-7 shrink-0 place-items-center border border-neutral-border font-mono text-caption text-success-text"
                  aria-hidden="true"
                  >{{ service.glyph }}</span
                ><span class="grid min-w-0"
                  ><b
                    class="block truncate font-mono text-caption leading-normal text-neutral-text"
                    >{{ service.name }}</b
                  ><small class="txt-caption text-neutral-text-muted">{{
                    service.label
                  }}</small></span
                ><span
                  class="ml-auto whitespace-nowrap font-mono text-caption leading-normal text-neutral-text-subtle"
                  >{{ service.percent }}</span
                >
                <span
                  class="service-indicator inline-block size-1.5 shrink-0 rounded-full"
                  :class="service.status === 'operational' ? 'bg-success-fill' : 'bg-warning-fill'"
                  role="img"
                  :aria-label="service.status === 'operational' ? 'Opérationnel' : 'Dégradé'"
                ></span>
              </UIButton>
            </div>
          </UICardBase>
        </section>

        <section id="traces" class="mt-8" aria-labelledby="traces-title">
          <div
            class="mb-3 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-5"
          >
            <div>
              <p class="txt-overline m-0 text-neutral-text-muted">ACTIVITÉ RÉCENTE</p>
              <h2 id="traces-title" class="txt-h6 mt-1 mb-0 text-neutral-text">
                Dernières traces
                <span
                  class="ml-1 align-middle font-mono text-caption leading-normal text-neutral-text-muted"
                  >{{
                    pageState === 'ready' ? filteredTraces.length.toString().padStart(2, '0') : '—'
                  }}</span
                >
              </h2>
            </div>
            <label class="w-full md:w-80">
              <UIFormSearchInput
                v-model="query"
                label="Rechercher dans les traces"
                placeholder="Filtrer par opération ou service"
                size="sm"
                :ui="{ root: 'w-full' }"
                @update:model-value="activeService = 'Tous les services'"
              />
            </label>
          </div>
          <div class="mb-2 flex flex-wrap items-center gap-2">
            <span class="txt-overline text-neutral-text-muted" aria-hidden="true">APERÇU :</span>
            <UISegmentGroup
              :model-value="pageState"
              :options="stateOptions"
              intent="neutral"
              variant="pill-subtle"
              size="sm"
              aria-label="États de démonstration"
              @update:model-value="selectState"
            />
          </div>
          <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
          <UIAlert
            v-if="pageState === 'error'"
            type="error"
            title="Impossible de charger les traces"
            description="Le jeu de données local est momentanément indisponible. Aucune requête réseau n’a été effectuée."
          >
            <template #content>
              <UIButton
                type="button"
                variant="subtle"
                intent="error"
                size="sm"
                @click="setState('ready')"
              >
                Réessayer
              </UIButton>
            </template>
          </UIAlert>
          <UICardBase v-else intent="neutral" :ui="{ body: 'p-0' }">
            <UITable
              :data="visibleTraces"
              :columns="traceColumns"
              :caption="tableCaption"
              empty="Aucune trace pour cette recherche"
              :loading="pageState === 'loading'"
              sticky="header"
              role="region"
              tabindex="0"
              aria-label="Traces récentes"
              :ui="{ base: 'min-w-[40rem]' }"
            >
              <template #loading>
                <div class="mx-auto w-full max-w-3xl px-4 py-2">
                  <div
                    v-for="n in 4"
                    :key="n"
                    class="grid grid-cols-[2fr_1fr_1fr_0.8fr] gap-4 border-b border-neutral-border-subtle py-3 last:border-b-0"
                  >
                    <span
                      v-for="col in 4"
                      :key="col"
                      class="h-2.5 rounded-xs bg-linear-to-r from-neutral-bg-subtle via-primary-bg-subtle to-neutral-bg-subtle"
                    ></span>
                  </div>
                  <p class="txt-caption m-0 py-2 text-neutral-text-muted">Lecture du signal…</p>
                </div>
              </template>
              <template #empty>
                <h3 class="sr-only">Aucune trace pour cette recherche</h3>
                <UIAlert
                  type="info"
                  title="Aucune trace pour cette recherche"
                  description="Essayez un autre terme, ou affichez toutes les opérations de démonstration."
                  class="mx-auto my-2 max-w-md text-left"
                >
                  <template #content>
                    <UIButton
                      type="button"
                      variant="subtle"
                      intent="neutral"
                      size="sm"
                      @click="clearFilters"
                    >
                      Effacer les filtres
                    </UIButton>
                  </template>
                </UIAlert>
              </template>
            </UITable>
            <div
              v-if="pageState === 'ready'"
              class="flex flex-wrap justify-between gap-2 border-t border-neutral-border px-3 py-2 txt-caption text-neutral-text-muted"
            >
              <span
                >Affichage de <b class="text-neutral-text">{{ filteredTraces.length }}</b> traces
                locales</span
              ><span
                >Actualisé à 14:36:12 UTC
                <span
                  class="online-dot ml-1 inline-block size-1.5 rounded-full bg-success-fill"
                  aria-hidden="true"
                ></span
              ></span>
            </div>
          </UICardBase>
        </section>

        <footer
          class="mt-6 flex flex-col justify-between gap-2 border-t border-neutral-border pt-3 text-caption text-neutral-text-muted md:flex-row"
        >
          <span
            >Signal / Atelier <span aria-hidden="true">·</span> Données fictives, aucune connexion
            réseau</span
          ><span
            >Référence fixe
            <code class="font-mono text-caption text-neutral-text-subtle"
              >2024-06-18T14:36:12Z</code
            ></span
          >
        </footer>
      </div>
    </section>
  </main>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .dash :deep(*),
  .dash :deep(*::before),
  .dash :deep(*::after) {
    scroll-behavior: auto !important;
    transition: none !important;
    animation: none !important;
  }
}
@media (forced-colors: active) {
  .nav-link--active,
  .service-item[aria-pressed='true'] {
    border: 1px solid CanvasText;
  }
  .online-dot,
  .nav-dot,
  .service-indicator {
    forced-color-adjust: none;
  }
}
</style>
