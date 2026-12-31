<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'

import UIAccordion from '~ui/app/components/Accordion/index.vue'
import UIAccordionItem from '~ui/app/components/Accordion/Item.vue'
import UIAccordionItemContent from '~ui/app/components/Accordion/ItemContent.vue'
import UIAccordionItemIndicator from '~ui/app/components/Accordion/ItemIndicator.vue'
import UIAccordionItemTrigger from '~ui/app/components/Accordion/ItemTrigger.vue'
import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UILink from '~ui/app/components/Link.vue'
import UIProgress from '~ui/app/components/Progress/index.vue'
import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'
import UITabsContent from '~ui/app/components/Tabs/Content.vue'
import UITabs from '~ui/app/components/Tabs/index.vue'
import UITabsTrigger from '~ui/app/components/Tabs/Trigger.vue'

type PageState = 'ready' | 'loading' | 'empty' | 'error'
type DetailTab = 'timeline' | 'attributes' | 'events'

const props = withDefaults(
  defineProps<{
    state?: PageState
    homeHref?: string
    backHref?: string
  }>(),
  {
    backHref: '#',
    homeHref: '#',
    state: 'ready',
  },
)

const pageState = shallowRef<PageState>(props.state)
const activeTab = shallowRef<DetailTab>('timeline')
const expandedSpans = shallowRef<string[]>(['span-root'])
const isPinned = shallowRef(false)
const announcement = shallowRef('')

watch(
  () => props.state,
  (state) => {
    pageState.value = state
  },
)

watch(activeTab, (tab) => {
  announcement.value = `Onglet ${tab === 'timeline' ? 'chronologie' : tab === 'attributes' ? 'attributs' : 'événements'} sélectionné`
})

const stateOptions = [
  { label: 'Données', value: 'ready' },
  { label: 'Chargement', value: 'loading' },
  { label: 'Vide', value: 'empty' },
  { label: 'Erreur', value: 'error' },
] satisfies { label: string; value: PageState }[]

const spans = [
  {
    depth: 0,
    detail: 'La confirmation a expiré après trois tentatives auprès du service d’inventaire.',
    duration: 842,
    id: 'span-root',
    kind: 'SERVER',
    name: 'POST /v1/checkout/confirm',
    service: 'checkout-api',
    start: 0,
    status: 'Erreur',
    tone: 'error',
  },
  {
    depth: 1,
    detail: 'Jeton vérifié, sujet acct_2024_0187 ; portée checkout:write.',
    duration: 83,
    id: 'span-auth',
    kind: 'CLIENT',
    name: 'verify_session',
    service: 'identity-edge',
    start: 21,
    status: 'OK',
    tone: 'success',
  },
  {
    depth: 1,
    detail: 'Délai dépassé après 3 essais. Le serveur a répondu 504 sur inventory-eu-03.',
    duration: 658,
    id: 'span-inventory',
    kind: 'CLIENT',
    name: 'reserve_stock',
    service: 'inventory-api',
    start: 128,
    status: 'Erreur',
    tone: 'error',
  },
  {
    depth: 2,
    detail: 'Clé non présente dans le cache ; valeur de secours absente.',
    duration: 14,
    id: 'span-cache',
    kind: 'CLIENT',
    name: 'GET inventory:sku:FR-4831',
    service: 'cache-cluster',
    start: 150,
    status: 'OK',
    tone: 'success',
  },
  {
    depth: 2,
    detail: 'Requête lente, partition warehouse_eu_west. Identifiant SQL : q_7f20a9b.',
    duration: 481,
    id: 'span-db',
    kind: 'DB',
    name: 'SELECT stock, warehouse_id FROM inventory_reservations WHERE sku = $1 AND region = $2',
    service: 'inventory-db-primary',
    start: 201,
    status: 'Lent',
    tone: 'warning',
  },
  {
    depth: 1,
    detail: 'Appel non envoyé : la réservation de stock a déjà échoué.',
    duration: 31,
    id: 'span-payment',
    kind: 'CLIENT',
    name: 'authorize_payment',
    service: 'payments-gateway',
    start: 795,
    status: 'Annulé',
    tone: 'muted',
  },
] as const

const toneBarClass = {
  error: 'bg-error-fill',
  muted: 'bg-neutral-fill',
  success: 'bg-success-fill',
  warning: 'bg-warning-fill',
} as const

const toneBadgeIntent = {
  error: 'error',
  muted: 'neutral',
  success: 'success',
  warning: 'warning',
} as const

const selectedSpan = computed(() => spans.find((span) => expandedSpans.value.includes(span.id)))
const attributes = [
  ['service.name', 'checkout-api'],
  ['http.request.method', 'POST'],
  [
    'url.full',
    'https://checkout.example.test/v1/checkout/confirm?basket=bn_0187&locale=fr-FR&source=atelier',
  ],
  ['http.response.status_code', '500'],
  ['user.id', 'acct_2024_0187'],
  ['deployment.environment', 'local-demo'],
  ['trace.sampled', 'true'],
] as const

function onStateSelect(next: string | undefined) {
  if (next === 'ready' || next === 'loading' || next === 'empty' || next === 'error') {
    setState(next)
  }
}

function setState(state: PageState) {
  pageState.value = state
  announcement.value = `État de la trace : ${state}`
}

function retry() {
  setState('ready')
}

async function copyTraceLink() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    announcement.value = 'Lien de la trace copié dans le presse-papiers.'
  } catch {
    announcement.value =
      'Copie refusée par le navigateur ; le lien reste visible dans la barre d’adresse.'
  }
}

function togglePinned() {
  isPinned.value = !isPinned.value
  announcement.value = isPinned.value
    ? 'Trace épinglée dans cette démonstration.'
    : 'Trace retirée des éléments épinglés.'
}
</script>

<template>
  <main
    class="min-h-screen bg-primary-bg text-sm leading-normal text-neutral-text"
    aria-labelledby="trace-title"
  >
    <header
      class="flex min-h-14 flex-wrap items-center gap-3 border-b border-neutral-border px-4 py-2 sm:gap-4 sm:px-6 lg:px-8"
    >
      <UILink
        :to="homeHref"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'flex items-center gap-2 text-xs text-neutral-text no-underline hover:no-underline',
        }"
      >
        <span
          class="grid size-8 place-items-center border border-neutral-text font-mono text-xs font-bold"
          aria-hidden="true"
          >S/</span
        >
        <span>signal <b class="font-bold tracking-widest uppercase">atelier</b></span>
      </UILink>
      <nav
        class="hidden items-center gap-2 text-xs text-neutral-text-muted sm:flex"
        aria-label="Fil d’Ariane"
      >
        <span>Traces</span><span aria-hidden="true">/</span
        ><b class="font-medium text-neutral-text">Détail</b>
      </nav>
      <UIBadge intent="success" variant="subtle" size="sm" :ui="{ root: 'ml-auto' }">
        DÉMO LOCALE
      </UIBadge>
    </header>

    <div class="mx-auto w-full max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
      <UILink
        :to="backHref"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'mb-5 inline-flex items-center gap-2 text-xs text-neutral-text-subtle no-underline hover:underline',
        }"
      >
        <span aria-hidden="true">←</span> Retour aux traces
      </UILink>

      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div class="min-w-0">
          <p class="txt-overline m-0 text-neutral-text-muted">
            TRACE <span aria-hidden="true">/</span> 18 JUIN 2024, 14:32:08.412 UTC
          </p>
          <div class="mt-2 flex flex-wrap items-center gap-3">
            <h1
              id="trace-title"
              class="txt-h5 m-0 min-w-0 max-w-full break-words text-neutral-text sm:text-h4 sm:leading-h4"
            >
              POST /v1/checkout/confirm
            </h1>
            <UIBadge intent="error" variant="subtle" size="sm">
              <span aria-hidden="true">!</span> Échec <span class="font-mono">500</span>
            </UIBadge>
          </div>
          <dl
            class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 txt-caption text-neutral-text-muted"
          >
            <div class="flex items-center gap-1.5">
              <dt class="m-0">ID</dt>
              <dd class="m-0">
                <code class="txt-mono-caption text-neutral-text-subtle"
                  >tr_8f31c4a2d9074bd1a2e66f1132c7a901</code
                >
              </dd>
            </div>
            <div class="flex items-center gap-1.5">
              <dt class="m-0">Durée</dt>
              <dd class="m-0">842 ms</dd>
            </div>
          </dl>
        </div>
        <div class="flex w-full gap-2 sm:w-auto">
          <UIButton
            class="flex-1 sm:flex-none"
            variant="subtle"
            intent="neutral"
            size="sm"
            type="button"
            @click="copyTraceLink"
          >
            Copier le lien
          </UIButton>
          <UIButton
            class="flex-1 sm:flex-none"
            variant="default"
            intent="primary"
            size="sm"
            type="button"
            :aria-pressed="isPinned"
            @click="togglePinned"
          >
            {{ isPinned ? 'Désépingler' : 'Épingler' }}
            <span aria-hidden="true">{{ isPinned ? '★' : '☆' }}</span>
          </UIButton>
        </div>
      </div>

      <UICardBase
        intent="primary"
        variant="subtle"
        class="mt-5 mb-4"
        :ui="{
          body: 'flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between',
        }"
      >
        <pre
          class="m-0 overflow-x-auto whitespace-pre txt-mono-caption text-success-text-subtle"
          aria-hidden="true"
        >
TRACE tr_8f31c4a2
[checkout-api]---+----[identity-edge]--+
                 `----[inventory-api]--X
                       `-[inventory-db]-'</pre>
        <p class="txt-caption text-left text-neutral-text-muted sm:max-w-xs sm:text-right">
          Parcours de confirmation : l’appel d’inventaire échoue avant l’autorisation du paiement.
        </p>
      </UICardBase>

      <div class="mb-3 flex flex-wrap items-center gap-2">
        <span class="txt-overline text-neutral-text-muted">APERÇU :</span>
        <UISegmentGroup
          :model-value="pageState"
          :options="stateOptions"
          intent="neutral"
          size="sm"
          variant="pill-subtle"
          aria-label="États de démonstration"
          @update:model-value="onStateSelect"
        />
      </div>
      <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>

      <UICardBase
        v-if="pageState === 'loading'"
        intent="neutral"
        variant="subtle"
        :ui="{ body: 'grid gap-3 p-4 txt-caption text-neutral-text-muted' }"
        role="status"
        aria-live="polite"
      >
        <span class="h-3 w-2/3 rounded-xs bg-neutral-fill-subtle" aria-hidden="true"></span>
        <span class="h-3 w-2/5 rounded-xs bg-neutral-fill-subtle" aria-hidden="true"></span>
        <span>Lecture de la trace…</span>
      </UICardBase>
      <UIAlert
        v-else-if="pageState === 'error'"
        type="error"
        title="Le détail ne peut pas être affiché"
        description="Le jeu de données local est momentanément indisponible. Aucun service externe n’est contacté."
      >
        <template #content>
          <UIButton variant="default" intent="error" size="sm" type="button" @click="retry">
            Réessayer
          </UIButton>
        </template>
      </UIAlert>
      <UIAlert
        v-else-if="pageState === 'empty'"
        type="info"
        title="Cette trace ne contient aucun span"
        description="Le détail de démonstration est vide. Choisissez un autre état pour retrouver la chronologie locale."
      >
        <template #content>
          <UIButton variant="subtle" intent="neutral" size="sm" type="button" @click="retry">
            Afficher la trace exemple
          </UIButton>
        </template>
      </UIAlert>
      <template v-else>
        <section class="mb-5" aria-label="Résumé de la trace">
          <ul class="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 xl:grid-cols-4">
            <li>
              <UICardBase intent="neutral" :ui="{ root: 'h-full' }">
                <p class="txt-caption m-0 text-neutral-text-muted">Durée totale</p>
                <p class="txt-h5 txt-numeric mt-1 text-neutral-text">
                  842 <span class="txt-caption text-neutral-text-subtle">ms</span>
                </p>
                <UIProgress
                  :model-value="84"
                  label="Durée totale"
                  intent="primary"
                  size="sm"
                  :ui="{ root: 'mt-2 grid-cols-1', label: 'sr-only', valueText: 'sr-only' }"
                />
              </UICardBase>
            </li>
            <li>
              <UICardBase intent="neutral" :ui="{ root: 'h-full' }">
                <p class="txt-caption m-0 text-neutral-text-muted">Nombre de spans</p>
                <p class="txt-h5 txt-numeric mt-1 text-neutral-text">06</p>
                <p class="txt-caption m-0 mt-1 text-neutral-text-muted">
                  5 appels exécutés · 1 annulé
                </p>
              </UICardBase>
            </li>
            <li>
              <UICardBase intent="neutral" :ui="{ root: 'h-full' }">
                <p class="txt-caption m-0 text-neutral-text-muted">Service racine</p>
                <p class="txt-h5 mt-1 truncate text-neutral-text">checkout-api</p>
                <p class="txt-caption m-0 mt-1 text-neutral-text-muted">
                  zone eu-west-1 · version 2.18.4
                </p>
              </UICardBase>
            </li>
            <li>
              <UICardBase intent="neutral" :ui="{ root: 'h-full' }">
                <p class="txt-caption m-0 text-neutral-text-muted">Échantillonnage</p>
                <p class="txt-h5 txt-numeric mt-1 text-neutral-text">
                  100 <span class="txt-caption text-neutral-text-subtle">%</span>
                </p>
                <p class="txt-caption m-0 mt-1 text-neutral-text-muted">
                  Décision : trace complète conservée
                </p>
              </UICardBase>
            </li>
          </ul>
        </section>

        <UICardBase
          intent="neutral"
          :ui="{ root: 'overflow-hidden', body: 'p-0' }"
          role="region"
          aria-label="Données détaillées de la trace"
        >
          <UITabs
            v-model="activeTab"
            intent="neutral"
            variant="line"
            size="sm"
            :render-content="false"
            :ui="{
              root: 'w-full',
              list: 'w-full bg-primary-bg-subtle px-2',
            }"
          >
            <template #list>
              <UITabsTrigger value="timeline">
                Chronologie <span class="txt-mono-caption text-neutral-text-muted">06</span>
              </UITabsTrigger>
              <UITabsTrigger value="attributes">
                Attributs <span class="txt-mono-caption text-neutral-text-muted">07</span>
              </UITabsTrigger>
              <UITabsTrigger value="events">
                Événements <span class="txt-mono-caption text-neutral-text-muted">02</span>
              </UITabsTrigger>
            </template>

            <UITabsContent
              v-if="activeTab === 'timeline'"
              value="timeline"
              :ui="{ root: 'px-3 pb-4 pt-4 sm:px-4' }"
            >
              <div class="mb-3 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 class="txt-h6 m-0 text-neutral-text">Chronologie des spans</h2>
                  <p class="txt-caption m-0 mt-1 text-neutral-text-muted">
                    Décalage et durée relatifs à la trace racine
                  </p>
                </div>
                <span
                  class="hidden items-center gap-2 txt-mono-caption text-neutral-text-muted sm:flex"
                  >0 ms <i class="h-px w-10 bg-neutral-border" aria-hidden="true"></i> 842 ms</span
                >
              </div>
              <div class="border-t border-neutral-border">
                <UIAccordion
                  v-model="expandedSpans"
                  intent="neutral"
                  :multiple="false"
                  :collapsible="true"
                >
                  <UIAccordionItem
                    v-for="span in spans"
                    :key="span.id"
                    :value="span.id"
                    :ui="{ root: 'border-neutral-border-subtle last:border-b-0' }"
                  >
                    <UIAccordionItemTrigger
                      :ui="{
                        root: 'grid min-h-12 w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-0 bg-primary-bg px-2 py-2 text-left sm:grid-cols-[auto_minmax(180px,1.4fr)_minmax(100px,1fr)_64px_72px]',
                      }"
                    >
                      <UIAccordionItemIndicator :ui="{ root: 'row-span-2 sm:row-span-1' }" />
                      <span class="grid min-w-0" :style="{ paddingLeft: `${span.depth * 16}px` }">
                        <span class="truncate txt-mono-caption text-neutral-text">{{
                          span.name
                        }}</span>
                        <span class="flex gap-1 txt-caption text-neutral-text-muted">
                          <span>{{ span.service }}</span>
                          <span aria-hidden="true">·</span>
                          <span>{{ span.kind }}</span>
                        </span>
                      </span>
                      <span
                        class="relative col-start-2 row-start-2 h-1.5 w-full overflow-hidden rounded-xs bg-neutral-fill-subtle sm:col-start-3 sm:row-start-1"
                        aria-hidden="true"
                      >
                        <i
                          class="absolute top-0 h-full min-w-0.5"
                          :class="toneBarClass[span.tone]"
                          :style="{
                            left: `${span.start / 8.42}%`,
                            width: `${Math.max(span.duration / 8.42, 2)}%`,
                          }"
                        ></i>
                      </span>
                      <span
                        class="col-start-3 row-start-1 text-right txt-mono-caption text-neutral-text-subtle whitespace-nowrap sm:col-start-4"
                        >{{ span.duration }} ms</span
                      >
                      <UIBadge
                        :intent="toneBadgeIntent[span.tone]"
                        variant="subtle"
                        size="sm"
                        :ui="{
                          root: 'col-start-3 row-start-2 justify-self-end whitespace-nowrap sm:col-start-5 sm:row-start-1',
                        }"
                      >
                        {{ span.status }}
                      </UIBadge>
                    </UIAccordionItemTrigger>
                    <UIAccordionItemContent
                      :ui="{
                        root: 'mx-2 mb-2 ml-9 rounded-xs border-l-2 border-primary-border bg-primary-bg-subtle px-3 py-2.5 sm:ml-10',
                      }"
                    >
                      <p class="txt-caption m-0 mb-2 text-neutral-text-subtle">
                        {{ span.detail }}
                      </p>
                      <dl class="m-0 flex flex-wrap gap-x-4 gap-y-1">
                        <div class="flex gap-1.5 txt-caption">
                          <dt class="text-neutral-text-muted">Service</dt>
                          <dd class="m-0 font-mono text-neutral-text">{{ span.service }}</dd>
                        </div>
                        <div class="flex gap-1.5 txt-caption">
                          <dt class="text-neutral-text-muted">Début</dt>
                          <dd class="m-0 font-mono text-neutral-text">+{{ span.start }} ms</dd>
                        </div>
                        <div class="flex gap-1.5 txt-caption">
                          <dt class="text-neutral-text-muted">Kind</dt>
                          <dd class="m-0 font-mono text-neutral-text">{{ span.kind }}</dd>
                        </div>
                      </dl>
                    </UIAccordionItemContent>
                  </UIAccordionItem>
                </UIAccordion>
              </div>
            </UITabsContent>

            <UITabsContent
              v-else-if="activeTab === 'attributes'"
              value="attributes"
              :ui="{ root: 'px-3 pb-4 pt-4 sm:px-4' }"
            >
              <div class="mb-3">
                <h2 class="txt-h6 m-0 text-neutral-text">Attributs de la trace</h2>
                <p class="txt-caption m-0 mt-1 text-neutral-text-muted">
                  Valeurs fixes du scénario de démonstration
                </p>
              </div>
              <dl class="m-0 border-t border-neutral-border">
                <div
                  v-for="[key, value] in attributes"
                  :key="key"
                  class="grid gap-1 border-b border-neutral-border-subtle px-2 py-2.5 last:border-b-0 sm:grid-cols-[minmax(170px,0.8fr)_minmax(0,2fr)] sm:gap-3"
                >
                  <dt class="m-0 min-w-0">
                    <code class="txt-mono-caption break-words text-neutral-text-muted">{{
                      key
                    }}</code>
                  </dt>
                  <dd class="m-0 min-w-0">
                    <code class="txt-mono-caption break-words text-neutral-text">{{ value }}</code>
                  </dd>
                </div>
              </dl>
            </UITabsContent>

            <UITabsContent v-else value="events" :ui="{ root: 'px-3 pb-4 pt-4 sm:px-4' }">
              <div class="mb-3">
                <h2 class="txt-h6 m-0 text-neutral-text">Événements enregistrés</h2>
                <p class="txt-caption m-0 mt-1 text-neutral-text-muted">
                  Deux événements annotent le span racine.
                </p>
              </div>
              <ul class="m-0 list-none border-t border-neutral-border p-0">
                <li
                  class="grid grid-cols-[64px_minmax(0,1fr)_auto] items-start gap-3 border-b border-neutral-border-subtle px-2 py-3 last:border-b-0 sm:grid-cols-[74px_minmax(0,1fr)_55px]"
                >
                  <span class="txt-mono-caption text-neutral-text-muted">+131 ms</span>
                  <span class="min-w-0">
                    <strong class="block font-medium txt-mono-caption text-neutral-text"
                      >inventory.retry</strong
                    >
                    <small class="mt-1 block txt-caption text-neutral-text-muted"
                      >Nouvelle tentative 2 sur 3 — délai 200 ms</small
                    >
                  </span>
                  <UIBadge
                    intent="neutral"
                    variant="subtle"
                    size="sm"
                    :ui="{ root: 'justify-self-end' }"
                  >
                    INFO
                  </UIBadge>
                </li>
                <li
                  class="grid grid-cols-[64px_minmax(0,1fr)_auto] items-start gap-3 border-b border-neutral-border-subtle px-2 py-3 last:border-b-0 sm:grid-cols-[74px_minmax(0,1fr)_55px]"
                >
                  <span class="txt-mono-caption text-neutral-text-muted">+791 ms</span>
                  <span class="min-w-0">
                    <strong class="block font-medium txt-mono-caption text-neutral-text"
                      >inventory.timeout</strong
                    >
                    <small class="mt-1 block txt-caption text-neutral-text-muted"
                      >Échec après 3 tentatives vers inventory-eu-03</small
                    >
                  </span>
                  <UIBadge
                    intent="error"
                    variant="subtle"
                    size="sm"
                    :ui="{ root: 'justify-self-end' }"
                  >
                    ERROR
                  </UIBadge>
                </li>
              </ul>
            </UITabsContent>
          </UITabs>
        </UICardBase>

        <aside
          v-if="selectedSpan && activeTab === 'timeline'"
          class="mt-3 flex items-start gap-2 txt-caption text-neutral-text-subtle"
          aria-live="polite"
        >
          <span class="font-mono text-success-text" aria-hidden="true">↳</span>
          <span>
            <b class="font-medium text-neutral-text">Span sélectionné :</b> {{ selectedSpan.name }}
            <span class="text-neutral-text-muted">dans {{ selectedSpan.service }}</span>
          </span>
        </aside>
      </template>

      <footer
        class="txt-caption mt-5 flex flex-col gap-2 border-t border-neutral-border pt-3 text-neutral-text-muted sm:flex-row sm:justify-between"
      >
        <span>
          Ensemble de données local et déterministe <span aria-hidden="true">·</span> aucune requête
          réseau
        </span>
        <span>
          Trace fixe
          <code class="txt-mono-caption text-neutral-text-subtle">tr_8f31c4a2</code>
        </span>
      </footer>
    </div>
  </main>
</template>
