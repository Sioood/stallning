<script setup lang="ts">
import { computed, h, shallowRef, watch } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIAvatar from '~ui/app/components/Avatar/index.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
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

const props = withDefaults(defineProps<{ state?: PageState }>(), { state: 'ready' })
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
]
const statusIntent = { error: 'error', success: 'success', warning: 'warning' } as const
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

function setState(state: PageState) {
  pageState.value = state
  announcement.value =
    state === 'error'
      ? 'Les données ne sont pas disponibles. Vous pouvez réessayer.'
      : `Affichage : ${state === 'ready' ? 'données de démonstration' : state}`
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

const traceColumns: UITableColumn<TraceRow>[] = [
  {
    accessorKey: 'operation',
    cell: ({ row }) =>
      h('div', { class: 'flex min-w-0 flex-col' }, [
        h(
          'a',
          {
            class:
              'max-w-[440px] truncate text-neutral-text no-underline hover:underline hover:underline-offset-2',
            href: '?path=/story/pages-trace-detail--default',
            title: row.original.operation,
          },
          row.original.operation,
        ),
        h('small', { class: 'font-mono text-neutral-text-muted' }, row.original.id),
      ]),
    header: 'Opération',
  },
  {
    accessorKey: 'service',
    cell: ({ row }) =>
      h(
        UIButton,
        {
          class: 'font-mono text-neutral-text-subtle',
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
</script>

<template>
  <main
    class="dash grid min-h-screen grid-cols-[224px_minmax(0,1fr)] bg-[var(--color-primary-bg)] font-[Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe_UI,sans-serif] text-sm leading-[1.45] text-[var(--color-neutral-text)] [--ink:var(--color-neutral-text)] [--muted:var(--color-neutral-text-muted)] [--line:var(--color-neutral-border)] [--paper:var(--color-primary-bg)] [--wash:var(--color-primary-bg-subtle)] [--green:var(--color-success-text)] [--red:var(--color-error-text)] max-[980px]:grid-cols-[190px_minmax(0,1fr)] max-[700px]:block"
    aria-labelledby="dash-title"
  >
    <aside
      class="rail flex flex-col gap-0 border-r border-[var(--line)] bg-[var(--wash)] px-4 pt-6 pb-[18px] max-[700px]:relative max-[700px]:block max-[700px]:border-r-0 max-[700px]:border-b max-[700px]:border-[var(--line)] max-[700px]:px-[14px] max-[700px]:py-[11px]"
      aria-label="Navigation principale"
    >
      <a
        class="brand flex items-center gap-[10px] text-[var(--ink)] text-[13px] leading-[1.1] tracking-[0.03em] no-underline max-[700px]:w-max"
        href="#overview"
        aria-label="Atelier de signaux, accueil"
      >
        <span
          class="brand-mark grid h-[34px] w-[34px] place-items-center border border-[var(--ink)] font-[ui-monospace,monospace] font-bold"
          aria-hidden="true"
          >S/</span
        >
        <span>signal<br /><b class="font-bold tracking-[0.14em] uppercase">atelier</b></span>
      </a>
      <p
        class="rail-label m-0 mt-12 mb-[11px] ml-2 text-[10px] font-bold tracking-[0.13em] text-[var(--muted)] max-[700px]:hidden"
      >
        ESPACE DE TRAVAIL
      </p>
      <nav
        class="nav-list grid gap-[3px] max-[700px]:mt-[11px] max-[700px]:grid-cols-2 max-[700px]:gap-1"
        aria-label="Sections"
      >
        <a
          class="nav-link nav-link--active flex min-h-[42px] items-center gap-[11px] border border-[var(--line)] bg-[var(--paper)] px-[10px] text-[var(--ink)] no-underline font-[650] first:w-5 first:font-[ui-monospace,monospace] first:text-[var(--muted)] max-[700px]:min-h-10 max-[700px]:w-full max-[700px]:px-[9px] max-[700px]:text-[11px]"
          href="#overview"
          aria-current="page"
          ><span aria-hidden="true">[=]</span> Vue d’ensemble</a
        >
        <a
          class="nav-link flex min-h-[42px] items-center gap-[11px] border border-transparent px-[10px] text-[var(--color-neutral-text-subtle)] no-underline first:w-5 first:font-[ui-monospace,monospace] first:text-[var(--muted)] max-[700px]:min-h-10 max-[700px]:w-full max-[700px]:px-[9px] max-[700px]:text-[11px]"
          href="#traces"
          ><span aria-hidden="true">[~]</span> Traces
          <span
            class="nav-count ml-auto text-[var(--muted)] text-[11px] font-[ui-monospace,monospace] leading-normal max-[700px]:hidden"
            >06</span
          ></a
        >
        <a
          class="nav-link flex min-h-[42px] items-center gap-[11px] border border-transparent px-[10px] text-[var(--color-neutral-text-subtle)] no-underline first:w-5 first:font-[ui-monospace,monospace] first:text-[var(--muted)] max-[700px]:min-h-10 max-[700px]:w-full max-[700px]:px-[9px] max-[700px]:text-[11px]"
          href="#services"
          ><span aria-hidden="true">[+]</span> Services</a
        >
        <a
          class="nav-link flex min-h-[42px] items-center gap-[11px] border border-transparent px-[10px] text-[var(--color-neutral-text-subtle)] no-underline first:w-5 first:font-[ui-monospace,monospace] first:text-[var(--muted)] max-[700px]:min-h-10 max-[700px]:w-full max-[700px]:px-[9px] max-[700px]:text-[11px]"
          href="#alerts"
          ><span aria-hidden="true">[!]</span> Alertes
          <span
            class="nav-dot ml-auto h-[7px] w-[7px] rounded-full bg-[var(--red)] max-[700px]:hidden"
            aria-label="2 alertes actives"
          ></span
        ></a>
      </nav>
      <div
        class="rail-foot mt-auto flex items-start gap-[9px] border-t border-[var(--line)] px-[7px] pt-[15px] text-[11px] text-[var(--muted)] max-[700px]:hidden"
      >
        <span
          class="online-dot mt-[5px] inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--color-success-fill)]"
          aria-hidden="true"
        ></span
        ><span
          >Environnement local<br /><b class="font-[550] text-[var(--ink)]"
            >démo déterministe</b
          ></span
        >
      </div>
    </aside>

    <section id="overview" class="workspace min-w-0 overflow-x-clip">
      <header
        class="topbar flex h-14 items-center justify-between border-b border-[var(--line)] px-[30px] max-[700px]:h-[46px] max-[700px]:px-[15px]"
      >
        <nav
          class="breadcrumb flex items-center gap-[10px] text-[12px] text-[var(--muted)] max-[700px]:text-[11px]"
          aria-label="Fil d’Ariane"
        >
          <span>Workspace</span><span aria-hidden="true">/</span
          ><b class="font-[550] text-[var(--ink)]">Vue d’ensemble</b>
        </nav>
        <div
          class="top-actions flex items-center gap-[18px] text-[12px] text-[var(--muted)] max-[700px]:gap-[10px]"
        >
          <span
            class="live-state flex items-center gap-[7px] text-[10px] tracking-[0.05em] text-[var(--color-success-text)] font-[ui-monospace,monospace] leading-normal max-[360px]:text-[9px]"
            ><span
              class="online-dot inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--color-success-fill)]"
              aria-hidden="true"
            ></span>
            DONNÉES LOCALES</span
          ><UIAvatar
            name="Camille Durand"
            :letters-only="true"
            size="sm"
            role="img"
            aria-label="Profil de Camille Durand"
            :ui="{
              fallback: 'avatar-fallback',
              root: 'avatar grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] text-[11px] font-[ui-monospace,monospace] leading-normal',
            }"
          />
        </div>
      </header>

      <div
        class="page-body mx-auto box-border w-[min(100%,1440px)] px-8 pt-[35px] pb-[22px] max-[980px]:px-[22px] max-[980px]:pt-7 max-[980px]:pb-[18px] max-[700px]:px-[15px] max-[700px]:pt-6 max-[700px]:pb-4 max-[360px]:px-[11px]"
      >
        <div
          class="page-heading flex items-end justify-between gap-5 max-[700px]:items-start max-[700px]:flex-col max-[700px]:gap-4"
        >
          <div>
            <p class="eyebrow m-0 text-[10px] font-bold tracking-[0.13em] text-[var(--muted)]">
              MARDI 18 JUIN 2024 <span aria-hidden="true">·</span> 14:36 UTC
            </p>
            <h1
              id="dash-title"
              class="mt-[7px] mb-[5px] text-[clamp(26px,3vw,34px)] font-[590] leading-[1.16] tracking-[-0.045em]"
            >
              Bonjour, Camille.
            </h1>
            <p class="subhead m-0 text-[14px] text-[var(--muted)]">
              Voici le signal de vos services sur les dernières heures.
            </p>
          </div>
          <div
            class="heading-actions grid justify-items-end gap-[7px] max-[700px]:justify-items-start"
          >
            <span
              id="radio-group:dashboard-period:label"
              class="range-label m-0 text-[10px] font-bold tracking-[0.13em] text-[var(--muted)]"
              >PÉRIODE</span
            >
            <UISegmentGroup
              id="dashboard-period"
              v-model="range"
              :options="rangeOptions"
              @update:model-value="selectRange"
              intent="neutral"
              variant="pill-subtle"
              size="sm"
              :ui="{
                item: 'range-option min-h-8 border border-transparent rounded-none bg-transparent px-[10px] text-[var(--color-neutral-text-subtle)] text-[12px] cursor-pointer font-[inherit] focus-visible:relative focus-visible:z-[1]',
                root: 'range-switch flex gap-[2px] border border-[var(--line)] bg-[var(--wash)] p-[3px]',
              }"
            />
          </div>
        </div>

        <figure
          class="signal-figure mt-[25px] mb-[18px] mx-0 flex items-center justify-between gap-[18px] border border-[var(--line)] bg-[var(--wash)] py-[11px] px-4 max-[700px]:mt-[19px] max-[700px]:items-start max-[700px]:flex-col max-[700px]:gap-2"
        >
          <pre
            class="m-0 overflow-hidden whitespace-pre text-[var(--color-success-text)] text-[10px] leading-[1.1] font-[ui-monospace,monospace]"
            aria-hidden="true"
            >{{ selectedPeriod.signalChart }}</pre>
          <figcaption class="text-right text-[12px] text-[var(--muted)] max-[700px]:text-left">
            Signal {{ selectedPeriod.signalSummary }} sur
            <b class="font-semibold text-[var(--ink)]">{{ rangeLabel }}</b
            >.
          </figcaption>
        </figure>

        <div
          class="metrics grid grid-cols-4 gap-3 max-[980px]:grid-cols-2 max-[700px]:gap-2 max-[360px]:grid-cols-1"
          role="group"
          aria-label="Indicateurs de la période"
        >
          <article
            class="metric relative min-h-[151px] min-w-0 max-[700px]:min-h-[138px] max-[360px]:min-h-[120px]"
          >
            <UICardBase
              intent="neutral"
              variant="default"
              size="sm"
              :ui="{
                body: 'metric-body border-0 rounded-none bg-transparent px-[15px] pt-[13px] pb-3 max-[700px]:px-[10px] max-[700px]:py-[11px]',
                root: 'metric-card min-h-[151px] border border-[var(--line)] rounded-none bg-[var(--paper)] max-[700px]:min-h-[138px] max-[360px]:min-h-[120px]',
              }"
            >
              <div
                class="metric-top flex items-center justify-between text-[12px] text-[var(--muted)]"
              >
                <span>Traces au total</span
                ><span
                  class="metric-glyph text-[10px] text-[var(--muted)] font-[ui-monospace,monospace] leading-normal"
                  aria-hidden="true"
                  >[ ]</span
                >
              </div>
              <strong
                class="mt-2 block text-[27px] leading-[1.1] tracking-[-0.06em] tabular-nums font-[ui-monospace,monospace] font-semibold max-[700px]:text-[22px]"
                >{{ selectedPeriod.metrics.totalTraces }}</strong
              >
              <p class="mt-[7px] mb-0 text-[10px] text-[var(--muted)]">
                <span class="delta text-[var(--green)] font-[650]">{{
                  selectedPeriod.metrics.traceDelta
                }}</span>
                vs période précédente
              </p>
              <div
                class="spark mt-2 flex h-[23px] items-end gap-1"
                role="img"
                aria-label="Tendance des traces sur la période sélectionnée"
              >
                <i
                  class="flex-1 bg-[var(--color-success-fill-subtle)]"
                  v-for="(value, index) in selectedPeriod.metrics.traceTrend"
                  :key="`${index}-${value}`"
                  :style="{ height: `${value}%` }"
                ></i>
              </div>
            </UICardBase>
          </article>
          <article
            class="metric relative min-h-[151px] min-w-0 max-[700px]:min-h-[138px] max-[360px]:min-h-[120px]"
          >
            <UICardBase
              intent="neutral"
              variant="default"
              size="sm"
              :ui="{
                body: 'metric-body border-0 rounded-none bg-transparent px-[15px] pt-[13px] pb-3 max-[700px]:px-[10px] max-[700px]:py-[11px]',
                root: 'metric-card min-h-[151px] border border-[var(--line)] rounded-none bg-[var(--paper)] max-[700px]:min-h-[138px] max-[360px]:min-h-[120px]',
              }"
            >
              <div
                class="metric-top flex items-center justify-between text-[12px] text-[var(--muted)]"
              >
                <span>Taux d’erreur</span
                ><span
                  class="metric-glyph metric-glyph--error text-[10px] text-[var(--red)] font-[ui-monospace,monospace] leading-normal"
                  aria-hidden="true"
                  >[!]</span
                >
              </div>
              <strong
                class="mt-2 block text-[27px] leading-[1.1] tracking-[-0.06em] tabular-nums font-[ui-monospace,monospace] font-semibold max-[700px]:text-[22px]"
                >{{ selectedPeriod.metrics.errorRate }}
                <small class="text-[14px] tracking-normal text-[var(--color-neutral-text-subtle)]"
                  >%</small
                ></strong
              >
              <p class="mt-[7px] mb-0 text-[10px] text-[var(--muted)]">
                <span class="delta text-[var(--green)] font-[650]">{{
                  selectedPeriod.metrics.errorDelta
                }}</span>
                vs période précédente
              </p>
              <div class="mini-line mt-[9px] h-[23px]">
                <svg
                  class="h-full w-full overflow-visible"
                  viewBox="0 0 160 30"
                  role="img"
                  aria-labelledby="error-trend-title"
                >
                  <title id="error-trend-title">Taux d’erreur sur {{ rangeLabel }}</title>
                  <path
                    class="fill-none stroke-[var(--color-success-text-subtle)] [stroke-width:1.5] [vector-effect:non-scaling-stroke]"
                    :d="selectedPeriod.metrics.errorTrendPath"
                  />
                </svg>
              </div>
            </UICardBase>
          </article>
          <article
            class="metric relative min-h-[151px] min-w-0 max-[700px]:min-h-[138px] max-[360px]:min-h-[120px]"
          >
            <UICardBase
              intent="neutral"
              variant="default"
              size="sm"
              :ui="{
                body: 'metric-body border-0 rounded-none bg-transparent px-[15px] pt-[13px] pb-3 max-[700px]:px-[10px] max-[700px]:py-[11px]',
                root: 'metric-card min-h-[151px] border border-[var(--line)] rounded-none bg-[var(--paper)] max-[700px]:min-h-[138px] max-[360px]:min-h-[120px]',
              }"
            >
              <div
                class="metric-top flex items-center justify-between text-[12px] text-[var(--muted)]"
              >
                <span>Latence p95</span
                ><span
                  class="metric-glyph text-[10px] text-[var(--muted)] font-[ui-monospace,monospace] leading-normal"
                  aria-hidden="true"
                  >[ms]</span
                >
              </div>
              <strong
                class="mt-2 block text-[27px] leading-[1.1] tracking-[-0.06em] tabular-nums font-[ui-monospace,monospace] font-semibold max-[700px]:text-[22px]"
                >{{ selectedPeriod.metrics.latencyP95 }}
                <small class="text-[14px] tracking-normal text-[var(--color-neutral-text-subtle)]"
                  >ms</small
                ></strong
              >
              <p class="mt-[7px] mb-0 text-[10px] text-[var(--muted)]">
                <span class="delta text-[var(--green)] font-[650]">{{
                  selectedPeriod.metrics.latencyDelta
                }}</span>
                vs période précédente
              </p>
              <div class="mini-line mt-[9px] h-[23px]">
                <svg
                  class="h-full w-full overflow-visible"
                  viewBox="0 0 160 30"
                  role="img"
                  aria-labelledby="latency-trend-title"
                >
                  <title id="latency-trend-title">Latence p95 sur {{ rangeLabel }}</title>
                  <path
                    class="fill-none stroke-[var(--color-success-text-subtle)] [stroke-width:1.5] [vector-effect:non-scaling-stroke]"
                    :d="selectedPeriod.metrics.latencyTrendPath"
                  />
                </svg>
              </div>
            </UICardBase>
          </article>
          <article
            class="metric relative min-h-[151px] min-w-0 max-[700px]:min-h-[138px] max-[360px]:min-h-[120px]"
          >
            <UICardBase
              intent="neutral"
              variant="default"
              size="sm"
              :ui="{
                body: 'metric-body border-0 rounded-none bg-transparent px-[15px] pt-[13px] pb-3 max-[700px]:px-[10px] max-[700px]:py-[11px]',
                root: 'metric-card min-h-[151px] border border-[var(--line)] rounded-none bg-[var(--paper)] max-[700px]:min-h-[138px] max-[360px]:min-h-[120px]',
              }"
            >
              <div
                class="metric-top flex items-center justify-between text-[12px] text-[var(--muted)]"
              >
                <span>Services actifs</span
                ><span
                  class="metric-glyph text-[10px] text-[var(--muted)] font-[ui-monospace,monospace] leading-normal"
                  aria-hidden="true"
                  >[+]</span
                >
              </div>
              <strong
                class="mt-2 block text-[27px] leading-[1.1] tracking-[-0.06em] tabular-nums font-[ui-monospace,monospace] font-semibold max-[700px]:text-[22px]"
                >{{ selectedPeriod.metrics.activeServices }}
                <small class="text-[14px] tracking-normal text-[var(--color-neutral-text-subtle)]"
                  >/ 12</small
                ></strong
              >
              <p class="mt-[7px] mb-0 text-[10px] text-[var(--muted)]">
                <span class="delta text-[var(--green)] font-[650]">Tous opérationnels</span>
              </p>
              <div
                class="service-bars mt-[14px] flex gap-1"
                role="img"
                :aria-label="`${selectedPeriod.metrics.activeServices} services opérationnels`"
              >
                <i
                  class="h-[7px] flex-1 bg-[var(--color-success-fill)]"
                  v-for="n in selectedPeriod.metrics.activeServices"
                  :key="n"
                ></i>
              </div>
            </UICardBase>
          </article>
        </div>

        <section id="services" class="service-strip mt-7" aria-label="État des services">
          <div
            class="section-heading mb-[11px] flex items-center justify-between gap-5 max-[700px]:items-start"
          >
            <div>
              <p class="eyebrow m-0 text-[10px] font-bold tracking-[0.13em] text-[var(--muted)]">
                VOTRE INFRASTRUCTURE
              </p>
              <h2 class="mt-1 mb-0 text-[18px] font-[580] tracking-[-0.025em]">Services suivis</h2>
            </div>
            <a href="#traces" class="text-link text-[12px] text-[var(--ink)] underline-offset-[3px]"
              >Explorer les traces <span aria-hidden="true">→</span></a
            >
          </div>
          <div
            class="service-grid grid grid-cols-3 border border-[var(--line)] max-[980px]:grid-cols-1"
          >
            <UIButton
              v-for="service in [
                {
                  label: 'API de paiement',
                  name: 'checkout-api',
                  percent: '99,58 %',
                  tone: 'warn',
                },
                { label: 'Identité', name: 'identity-edge', percent: '100 %', tone: 'good' },
                { label: 'Catalogue', name: 'catalog-worker', percent: '99,99 %', tone: 'good' },
              ]"
              :key="service.name"
              type="button"
              variant="ghost"
              intent="neutral"
              size="sm"
              class="service-item flex min-h-[61px] min-w-0 items-center gap-[10px] border-0 border-r border-[var(--line)] bg-[var(--paper)] px-[13px] py-[9px] text-left cursor-pointer aria-[pressed=true]:bg-[var(--color-success-surface-subtle)] aria-[pressed=true]:[box-shadow:inset_0_0_0_1px_var(--color-success-border-subtle)] last:border-r-0 max-[980px]:border-r-0 max-[980px]:border-b max-[980px]:border-[var(--line)] max-[980px]:last:border-b-0"
              :aria-pressed="activeService === service.name"
              @click="toggleService(service.name)"
            >
              <span
                class="service-icon grid h-[29px] w-[29px] place-items-center border border-[var(--line)] text-[var(--color-success-text)] text-[10px] font-[ui-monospace,monospace] leading-normal"
                aria-hidden="true"
                >{{
                  service.name === 'checkout-api'
                    ? '$'
                    : service.name === 'identity-edge'
                      ? 'id'
                      : '::'
                }}</span
              ><span class="service-name grid min-w-0"
                ><b
                  class="block overflow-hidden text-ellipsis whitespace-nowrap text-[var(--ink)] text-[11px] font-[ui-monospace,monospace] leading-normal"
                  >{{ service.name }}</b
                ><small class="text-[10px] text-[var(--muted)]">{{ service.label }}</small></span
              ><span
                class="service-uptime ml-auto whitespace-nowrap text-[10px] text-[var(--color-neutral-text-subtle)] font-[ui-monospace,monospace] leading-normal"
                >{{ service.percent }}</span
              ><span
                class="service-indicator inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--color-success-fill)]"
                :class="
                  service.tone === 'warn'
                    ? 'bg-[var(--color-warning-fill)]'
                    : 'bg-[var(--color-success-fill)]'
                "
                :aria-label="service.tone === 'good' ? 'Opérationnel' : 'Dégradé'"
              ></span>
            </UIButton>
          </div>
        </section>

        <section id="traces" class="trace-section mt-[30px]" aria-labelledby="traces-title">
          <div
            class="section-heading trace-heading mb-3 flex items-center justify-between gap-5 max-[700px]:items-start max-[700px]:flex-col"
          >
            <div>
              <p class="eyebrow m-0 text-[10px] font-bold tracking-[0.13em] text-[var(--muted)]">
                ACTIVITÉ RÉCENTE
              </p>
              <h2 id="traces-title" class="mt-1 mb-0 text-[18px] font-[580] tracking-[-0.025em]">
                Dernières traces
                <span
                  class="count ml-[5px] align-middle text-[var(--muted)] text-[11px] font-[ui-monospace,monospace] leading-normal"
                  >{{
                    pageState === 'ready' ? filteredTraces.length.toString().padStart(2, '0') : '—'
                  }}</span
                >
              </h2>
            </div>
            <label class="w-[min(330px,45%)] max-[700px]:w-full">
              <span class="sr-only">Rechercher dans les traces</span>
              <UIFormSearchInput
                v-model="query"
                placeholder="Filtrer par opération ou service"
                :ui="{
                  input: 'text-[12px]',
                  shell: 'border-[var(--line)] bg-[var(--paper)]',
                }"
                @update:model-value="activeService = 'Tous les services'"
              />
            </label>
          </div>
          <div
            class="state-tools mb-2 flex items-center gap-1 max-[700px]:flex-wrap"
            role="group"
            aria-label="États de démonstration"
          >
            <span class="mr-1 text-[9px]">APERÇU :</span
            ><UIButton
              type="button"
              variant="ghost"
              intent="neutral"
              size="sm"
              class="state-tool-button min-h-[26px] border border-[var(--line)] px-2 text-[10px] aria-[pressed=true]:border-[var(--ink)] aria-[pressed=true]:bg-[var(--ink)] aria-[pressed=true]:text-[var(--paper)] focus-visible:relative focus-visible:z-[1]"
              :aria-pressed="pageState === 'ready'"
              @click="setState('ready')"
            >
              Données</UIButton
            ><UIButton
              type="button"
              variant="ghost"
              intent="neutral"
              size="sm"
              class="state-tool-button min-h-[26px] border border-[var(--line)] px-2 text-[10px] aria-[pressed=true]:border-[var(--ink)] aria-[pressed=true]:bg-[var(--ink)] aria-[pressed=true]:text-[var(--paper)] focus-visible:relative focus-visible:z-[1]"
              :aria-pressed="pageState === 'loading'"
              @click="setState('loading')"
            >
              Chargement</UIButton
            ><UIButton
              type="button"
              variant="ghost"
              intent="neutral"
              size="sm"
              class="state-tool-button min-h-[26px] border border-[var(--line)] px-2 text-[10px] aria-[pressed=true]:border-[var(--ink)] aria-[pressed=true]:bg-[var(--ink)] aria-[pressed=true]:text-[var(--paper)] focus-visible:relative focus-visible:z-[1]"
              :aria-pressed="pageState === 'empty'"
              @click="setState('empty')"
            >
              Vide</UIButton
            ><UIButton
              type="button"
              variant="ghost"
              intent="neutral"
              size="sm"
              class="state-tool-button min-h-[26px] border border-[var(--line)] px-2 text-[10px] aria-[pressed=true]:border-[var(--ink)] aria-[pressed=true]:bg-[var(--ink)] aria-[pressed=true]:text-[var(--paper)] focus-visible:relative focus-visible:z-[1]"
              :aria-pressed="pageState === 'error'"
              @click="setState('error')"
            >
              Erreur
            </UIButton>
          </div>
          <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
          <div
            v-if="pageState === 'loading'"
            class="table-shell overflow-hidden border border-[var(--line)] max-[700px]:overflow-x-auto"
            role="status"
            aria-live="polite"
            aria-label="Chargement des traces"
          >
            <div
              class="loading-row grid grid-cols-[2fr_1fr_1fr_0.8fr] gap-[18px] border-b border-[var(--color-neutral-border-subtle)] px-3 py-4"
              v-for="n in 4"
              :key="n"
            >
              <span
                class="h-[10px] bg-[linear-gradient(90deg,var(--color-neutral-bg-subtle)_0%,var(--color-primary-bg-subtle)_50%,var(--color-neutral-bg-subtle)_100%)]"
              ></span
              ><span
                class="h-[10px] bg-[linear-gradient(90deg,var(--color-neutral-bg-subtle)_0%,var(--color-primary-bg-subtle)_50%,var(--color-neutral-bg-subtle)_100%)]"
              ></span
              ><span
                class="h-[10px] bg-[linear-gradient(90deg,var(--color-neutral-bg-subtle)_0%,var(--color-primary-bg-subtle)_50%,var(--color-neutral-bg-subtle)_100%)]"
              ></span
              ><span
                class="h-[10px] bg-[linear-gradient(90deg,var(--color-neutral-bg-subtle)_0%,var(--color-primary-bg-subtle)_50%,var(--color-neutral-bg-subtle)_100%)]"
              ></span>
            </div>
            <p class="loading-label mx-3 my-[10px] text-[11px] text-[var(--muted)]">
              Lecture du signal…
            </p>
          </div>
          <UIAlert
            v-else-if="pageState === 'error'"
            type="error"
            title="Impossible de charger les traces"
            description="Le jeu de données local est momentanément indisponible. Aucune requête réseau n’a été effectuée."
            role="alert"
            :ui="{
              content: 'state-panel-content',
              description:
                'state-panel-copy mb-[13px] max-w-[420px] text-[12px] text-[var(--muted)]',
              root: 'state-panel state-panel--error grid justify-items-center border border-[var(--color-error-border-subtle)] bg-[var(--color-error-surface-subtle)] px-[18px] py-[30px] text-center',
              title: 'state-panel-title mt-[9px] mb-1 text-[15px] font-semibold',
            }"
          >
            <template #content>
              <UIButton
                class="action-button min-h-9 border border-[var(--ink)] bg-[var(--ink)] px-3 text-[var(--paper)] text-[12px] rounded-none cursor-pointer"
                type="button"
                variant="default"
                intent="neutral"
                size="sm"
                @click="setState('ready')"
              >
                Réessayer
              </UIButton>
            </template>
          </UIAlert>
          <div
            v-else-if="pageState === 'empty' || filteredTraces.length === 0"
            class="state-panel state-panel--empty grid justify-items-center border border-[var(--line)] bg-[var(--wash)] px-[18px] py-[30px] text-center"
          >
            <span
              class="state-symbol text-[var(--color-success-text)] text-[14px] font-[ui-monospace,monospace] leading-normal"
              aria-hidden="true"
              >[ ]</span
            >
            <h3 class="mt-[9px] mb-1 text-[15px] font-semibold">
              Aucune trace pour cette recherche
            </h3>
            <p class="mb-[13px] max-w-[420px] text-[12px] text-[var(--muted)]">
              Essayez un autre terme, ou affichez toutes les opérations de démonstration.
            </p>
            <UIButton
              class="action-button action-button--quiet min-h-9 border border-[var(--line)] bg-[var(--paper)] px-3 text-[var(--ink)] text-[12px] rounded-none cursor-pointer"
              type="button"
              variant="ghost"
              intent="neutral"
              size="sm"
              @click="clearFilters"
            >
              Effacer les filtres
            </UIButton>
          </div>
          <div v-if="pageState === 'ready'" class="overflow-x-auto border border-[var(--line)]">
            <UITable
              :key="`${range}:${activeService}:${query}`"
              :data="filteredTraces"
              :columns="traceColumns"
              caption="Traces récentes, filtrées localement. Les liens ouvrent le détail de démonstration."
              sticky="header"
              class="min-w-[650px]"
            />
            <div
              class="flex justify-between gap-[10px] border-t border-[var(--line)] px-3 py-[9px] text-[10px] text-[var(--muted)]"
            >
              <span
                >Affichage de <b class="text-[var(--ink)]">{{ filteredTraces.length }}</b> traces
                locales</span
              ><span
                >Actualisé à 14:36:12 UTC
                <span
                  class="online-dot ml-[5px] inline-block h-[6px] w-[6px] rounded-full bg-[var(--color-success-fill)]"
                  aria-hidden="true"
                ></span
              ></span>
            </div>
          </div>
        </section>
        <footer
          class="page-footer flex justify-between gap-3 mt-[25px] pt-[10px] border-t border-[var(--line)] text-[10px] text-[var(--muted)] max-[700px]:flex-col"
        >
          <span
            >Signal / Atelier <span aria-hidden="true">·</span> Données fictives, aucune connexion
            réseau</span
          ><span
            >Référence fixe
            <code
              class="text-[var(--color-neutral-text-subtle)] text-[10px] font-[ui-monospace,monospace] leading-normal"
              >2024-06-18T14:36:12Z</code
            ></span
          >
        </footer>
      </div>
    </section>
  </main>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}
:global(body) {
  margin: 0;
}
:deep(.range-switch [data-part='item-text']) {
  color: var(--color-neutral-text);
}
:deep(.range-switch .range-option[data-state='checked'] [data-part='item-text']) {
  color: var(--color-neutral-on-fill-subtle);
}
:deep(.range-switch .range-option[data-state='checked']) {
  border-color: var(--line);
  background: var(--paper);
  color: var(--ink);
}
button:focus-visible,
a:focus-visible,
input:focus-visible {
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
  .status-pill,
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
