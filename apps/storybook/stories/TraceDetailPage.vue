<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'

import UIAccordion from '~ui/app/components/Accordion/index.vue'
import UIAccordionItem from '~ui/app/components/Accordion/Item.vue'
import UIAccordionItemContent from '~ui/app/components/Accordion/ItemContent.vue'
import UIAccordionItemTrigger from '~ui/app/components/Accordion/ItemTrigger.vue'
import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UITabs from '~ui/app/components/Tabs/index.vue'
import UITabsContent from '~ui/app/components/Tabs/Content.vue'
import UITabsTrigger from '~ui/app/components/Tabs/Trigger.vue'

type PageState = 'ready' | 'loading' | 'empty' | 'error'
type DetailTab = 'timeline' | 'attributes' | 'events'

const props = withDefaults(defineProps<{ state?: PageState }>(), { state: 'ready' })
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
    class="trace-page min-h-screen text-sm leading-[1.45] text-[var(--color-neutral-text)] [background:var(--color-primary-bg)] [font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif]"
    aria-labelledby="trace-title"
  >
    <header
      class="flex h-14 items-center gap-5 border-b border-[var(--line)] px-[30px] max-[640px]:h-[49px] max-[640px]:gap-[10px] max-[640px]:px-[13px]"
    >
      <a
        class="flex items-center gap-[9px] text-xs text-[var(--ink)] no-underline"
        href="?path=/story/pages-dashboard--default"
        aria-label="Retour au dashboard"
        ><span
          class="grid size-[31px] place-items-center border border-[var(--ink)] font-mono text-[11px] font-bold"
          aria-hidden="true"
          >S/</span
        ><span>signal <b class="font-bold tracking-[0.12em] uppercase">atelier</b></span></a
      >
      <div
        class="ml-3 flex items-center gap-[10px] text-xs text-[var(--muted)] max-[640px]:ml-[3px] max-[380px]:hidden"
      >
        <span>Traces</span><span aria-hidden="true">/</span
        ><b class="font-[550] text-[var(--ink)]">Détail</b>
      </div>
      <span
        class="ml-auto flex items-center gap-[7px] font-mono text-[10px] tracking-[0.04em] text-[var(--color-success-text)] max-[380px]:text-[9px]"
        ><i
          class="size-[7px] rounded-full bg-[var(--color-success-fill)] forced-colors:[forced-color-adjust:none]"
          aria-hidden="true"
        ></i>
        DÉMO LOCALE</span
      >
    </header>
    <div
      class="mx-auto w-full max-w-[1360px] px-[30px] pb-5 pt-[23px] max-[900px]:px-5 max-[640px]:px-[13px] max-[640px]:pb-[15px] max-[640px]:pt-[18px]"
    >
      <a
        class="mb-[22px] inline-flex items-center gap-[7px] text-xs text-[var(--color-neutral-text-subtle)] no-underline hover:underline hover:decoration-[3px] hover:underline-offset-[3px] max-[640px]:mb-[17px]"
        href="?path=/story/pages-dashboard--default"
        ><span aria-hidden="true">←</span> Retour aux traces</a
      >
      <div
        class="flex items-end justify-between gap-5 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-3"
      >
        <div class="title-block">
          <p class="m-0 text-[10px] font-bold tracking-[0.12em] text-[var(--muted)]">
            TRACE <span aria-hidden="true">/</span> 18 JUIN 2024, 14:32:08.412 UTC
          </p>
          <div
            class="mt-[7px] flex flex-wrap items-center gap-[11px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[7px]"
          >
            <h1
              id="trace-title"
              class="m-0 text-[clamp(22px,2.4vw,30px)] font-[590] leading-[1.2] tracking-[-0.04em]"
            >
              POST /v1/checkout/confirm
            </h1>
            <UIBadge
              intent="error"
              variant="subtle"
              size="sm"
              :ui="{
                root: 'inline-flex items-center gap-[5px] px-[7px] py-1 text-[10px] [&>span]:font-mono [&>span]:text-[11px] [&>small]:font-mono [&>small]:text-[9px]',
              }"
            >
              <span aria-hidden="true">!</span> Échec <small>500</small>
            </UIBadge>
          </div>
          <p class="mt-[9px] flex flex-wrap gap-[7px] text-[11px] text-[var(--muted)]">
            ID
            <code class="font-mono text-[10px] text-[var(--color-neutral-text-subtle)]">
              tr_8f31c4a2d9074bd1a2e66f1132c7a901
            </code>
            <span aria-hidden="true"> · </span>
            <span>842 ms</span>
          </p>
        </div>
        <div class="flex gap-[7px] max-[640px]:w-full">
          <UIButton
            class="min-h-[38px] cursor-pointer rounded-none border border-[var(--line)] bg-[var(--paper)] px-3 text-xs text-[var(--ink)] [font:inherit] hover:brightness-[0.91] focus-visible:outline-2 focus-visible:outline-[var(--color-success-border)] focus-visible:outline-offset-[3px] max-[640px]:flex-1"
            variant="default"
            intent="neutral"
            size="sm"
            type="button"
            @click="copyTraceLink"
          >
            Copier le lien
          </UIButton>
          <UIButton
            class="min-h-[38px] cursor-pointer rounded-none border border-[var(--ink)] bg-[var(--ink)] px-3 text-xs text-[var(--paper)] [font:inherit] hover:brightness-[0.91] focus-visible:outline-2 focus-visible:outline-[var(--color-success-border)] focus-visible:outline-offset-[3px] max-[640px]:flex-1"
            variant="default"
            intent="neutral"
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

      <figure
        class="mt-5 mb-[15px] flex items-center justify-between gap-5 border border-[var(--line)] bg-[var(--wash)] px-[13px] py-[9px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-2"
      >
        <pre
          class="m-0 overflow-hidden whitespace-pre font-mono text-[10px] leading-[1.35] text-[var(--color-success-text-subtle)]"
          aria-hidden="true"
        >
TRACE tr_8f31c4a2
[checkout-api]---+----[identity-edge]--+
                 `----[inventory-api]--X
                       `-[inventory-db]-'</pre>
        <figcaption class="text-right text-[11px] text-[var(--muted)] max-[640px]:text-left">
          Parcours de confirmation : l’appel d’inventaire échoue avant l’autorisation du paiement.
        </figcaption>
      </figure>

      <div
        class="mb-[10px] flex items-center gap-1 max-[380px]:flex-wrap"
        role="group"
        aria-label="États de démonstration"
      >
        <span class="mr-1 text-[9px] font-bold tracking-[0.13em] text-[var(--muted)]">APERÇU :</span
        ><UIButton
          class="min-h-[27px] cursor-pointer border border-[var(--line)] bg-[var(--paper)] px-2 text-[10px] text-[var(--muted)] [font:inherit] aria-pressed:border-[var(--ink)] aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--paper)]"
          variant="ghost"
          intent="neutral"
          size="sm"
          type="button"
          :aria-pressed="pageState === 'ready'"
          @click="setState('ready')"
        >
          Données</UIButton
        ><UIButton
          class="min-h-[27px] cursor-pointer border border-[var(--line)] bg-[var(--paper)] px-2 text-[10px] text-[var(--muted)] [font:inherit] aria-pressed:border-[var(--ink)] aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--paper)]"
          variant="ghost"
          intent="neutral"
          size="sm"
          type="button"
          :aria-pressed="pageState === 'loading'"
          @click="setState('loading')"
        >
          Chargement</UIButton
        ><UIButton
          class="min-h-[27px] cursor-pointer border border-[var(--line)] bg-[var(--paper)] px-2 text-[10px] text-[var(--muted)] [font:inherit] aria-pressed:border-[var(--ink)] aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--paper)]"
          variant="ghost"
          intent="neutral"
          size="sm"
          type="button"
          :aria-pressed="pageState === 'empty'"
          @click="setState('empty')"
        >
          Vide</UIButton
        ><UIButton
          class="min-h-[27px] cursor-pointer border border-[var(--line)] bg-[var(--paper)] px-2 text-[10px] text-[var(--muted)] [font:inherit] aria-pressed:border-[var(--ink)] aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--paper)]"
          variant="ghost"
          intent="neutral"
          size="sm"
          type="button"
          :aria-pressed="pageState === 'error'"
          @click="setState('error')"
        >
          Erreur
        </UIButton>
      </div>
      <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
      <div
        v-if="pageState === 'loading'"
        class="grid gap-3 border border-[var(--line)] px-[15px] py-[22px] text-[11px] text-[var(--muted)]"
        role="status"
        aria-live="polite"
      >
        <span class="h-3 w-[70%] bg-[var(--color-neutral-fill-subtle)]"></span
        ><span class="h-3 w-[42%] bg-[var(--color-neutral-fill-subtle)]"></span
        ><span>Lecture de la trace…</span>
      </div>
      <UIAlert
        v-else-if="pageState === 'error'"
        type="error"
        title="Le détail ne peut pas être affiché"
        description="Le jeu de données local est momentanément indisponible. Aucun service externe n’est contacté."
        role="alert"
        :ui="{
          root: 'grid justify-items-center border border-[var(--color-error-border-subtle)] bg-[var(--color-error-surface-subtle)] px-[15px] py-[30px] text-center',
          title: 'state-panel-title m-0 mt-2 mb-1 text-[15px]',
          description:
            'state-panel-copy m-0 mb-[13px] max-w-[410px] text-[11px] text-[var(--muted)]',
        }"
      >
        <template #content>
          <UIButton
            class="min-h-[38px] cursor-pointer rounded-none border border-[var(--ink)] bg-[var(--ink)] px-3 text-xs text-[var(--paper)] [font:inherit] hover:brightness-[0.91] focus-visible:outline-2 focus-visible:outline-[var(--color-success-border)] focus-visible:outline-offset-[3px]"
            variant="default"
            intent="neutral"
            size="sm"
            type="button"
            @click="retry"
          >
            Réessayer
          </UIButton>
        </template>
      </UIAlert>
      <div
        v-else-if="pageState === 'empty'"
        class="grid justify-items-center border border-[var(--line)] bg-[var(--wash)] px-[15px] py-[30px] text-center"
      >
        <span class="font-mono text-[14px] text-[var(--color-success-text)]" aria-hidden="true"
          >[ ]</span
        >
        <h2 class="mt-2 mb-1 text-[15px]">Cette trace ne contient aucun span</h2>
        <p class="mb-[13px] max-w-[410px] text-[11px] text-[var(--muted)]">
          Le détail de démonstration est vide. Choisissez un autre état pour retrouver la
          chronologie locale.
        </p>
        <UIButton
          class="action-button action-button--quiet"
          variant="default"
          intent="neutral"
          size="sm"
          type="button"
          @click="retry"
        >
          Afficher la trace exemple
        </UIButton>
      </div>
      <template v-else>
        <section
          class="mb-[18px] grid grid-cols-4 border border-[var(--line)] max-[900px]:grid-cols-2 max-[380px]:grid-cols-1"
          aria-label="Résumé de la trace"
        >
          <article
            class="min-h-[100px] min-w-0 border-r border-[var(--line)] p-3.5 last:border-r-0 max-[900px]:min-h-[88px] max-[900px]:p-[10px] max-[900px]:[&:nth-child(2)]:border-r-0 max-[900px]:[&:nth-child(-n+2)]:border-b max-[380px]:min-h-[68px] max-[380px]:border-r-0 max-[380px]:border-b max-[380px]:last:border-b-0"
          >
            <UICardBase
              intent="neutral"
              variant="default"
              size="sm"
              :ui="{
                root: 'h-full border-0 rounded-none bg-transparent',
                body: 'grid content-start gap-1 border-0 bg-transparent p-0 [&>span]:text-[10px] [&>span]:text-[var(--muted)] [&>strong]:font-mono [&>strong]:text-[19px] [&>strong]:font-semibold [&>strong]:leading-[1.25] [&>strong]:tracking-[-0.04em] [&>strong>small]:text-[11px] [&>strong>small]:text-[var(--color-neutral-text-subtle)] [&>small]:text-[10px] [&>small]:text-[var(--muted)]',
              }"
            >
              <span>Durée totale</span><strong>842 <small>ms</small></strong>
              <div class="mt-1 h-[3px] w-full bg-[var(--color-neutral-fill-subtle)]">
                <i class="block h-full w-[84%] bg-[var(--color-success-fill)]"></i>
              </div>
            </UICardBase>
          </article>
          <article
            class="min-h-[100px] min-w-0 border-r border-[var(--line)] p-3.5 last:border-r-0 max-[900px]:min-h-[88px] max-[900px]:p-[10px] max-[900px]:[&:nth-child(2)]:border-r-0 max-[900px]:[&:nth-child(-n+2)]:border-b max-[380px]:min-h-[68px] max-[380px]:border-r-0 max-[380px]:border-b max-[380px]:last:border-b-0"
          >
            <UICardBase
              intent="neutral"
              variant="default"
              size="sm"
              :ui="{
                root: 'h-full border-0 rounded-none bg-transparent',
                body: 'grid content-start gap-1 border-0 bg-transparent p-0 [&>span]:text-[10px] [&>span]:text-[var(--muted)] [&>strong]:font-mono [&>strong]:text-[19px] [&>strong]:font-semibold [&>strong]:leading-[1.25] [&>strong]:tracking-[-0.04em] [&>strong>small]:text-[11px] [&>strong>small]:text-[var(--color-neutral-text-subtle)] [&>small]:text-[10px] [&>small]:text-[var(--muted)]',
              }"
            >
              <span>Nombre de spans</span><strong>06</strong
              ><small>5 appels exécutés · 1 annulé</small>
            </UICardBase>
          </article>
          <article
            class="min-h-[100px] min-w-0 border-r border-[var(--line)] p-3.5 last:border-r-0 max-[900px]:min-h-[88px] max-[900px]:p-[10px] max-[900px]:[&:nth-child(2)]:border-r-0 max-[900px]:[&:nth-child(-n+2)]:border-b max-[380px]:min-h-[68px] max-[380px]:border-r-0 max-[380px]:border-b max-[380px]:last:border-b-0"
          >
            <UICardBase
              intent="neutral"
              variant="default"
              size="sm"
              :ui="{
                root: 'h-full border-0 rounded-none bg-transparent',
                body: 'grid content-start gap-1 border-0 bg-transparent p-0 [&>span]:text-[10px] [&>span]:text-[var(--muted)] [&>strong]:font-mono [&>strong]:text-[19px] [&>strong]:font-semibold [&>strong]:leading-[1.25] [&>strong]:tracking-[-0.04em] [&>strong>small]:text-[11px] [&>strong>small]:text-[var(--color-neutral-text-subtle)] [&>small]:text-[10px] [&>small]:text-[var(--muted)]',
              }"
            >
              <span>Service racine</span
              ><strong
                class="overflow-hidden text-ellipsis whitespace-nowrap text-base max-[640px]:text-[13px]"
                >checkout-api</strong
              ><small>zone eu-west-1 · version 2.18.4</small>
            </UICardBase>
          </article>
          <article
            class="min-h-[100px] min-w-0 border-r border-[var(--line)] p-3.5 last:border-r-0 max-[900px]:min-h-[88px] max-[900px]:p-[10px] max-[900px]:[&:nth-child(2)]:border-r-0 max-[900px]:[&:nth-child(-n+2)]:border-b max-[380px]:min-h-[68px] max-[380px]:border-r-0 max-[380px]:border-b max-[380px]:last:border-b-0"
          >
            <UICardBase
              intent="neutral"
              variant="default"
              size="sm"
              :ui="{
                root: 'h-full border-0 rounded-none bg-transparent',
                body: 'grid content-start gap-1 border-0 bg-transparent p-0 [&>span]:text-[10px] [&>span]:text-[var(--muted)] [&>strong]:font-mono [&>strong]:text-[19px] [&>strong]:font-semibold [&>strong]:leading-[1.25] [&>strong]:tracking-[-0.04em] [&>strong>small]:text-[11px] [&>strong>small]:text-[var(--color-neutral-text-subtle)] [&>small]:text-[10px] [&>small]:text-[var(--muted)]',
              }"
            >
              <span>Échantillonnage</span><strong>100 <small>%</small></strong
              ><small>Décision : trace complète conservée</small>
            </UICardBase>
          </article>
        </section>

        <section class="border border-[var(--line)]" aria-label="Données détaillées de la trace">
          <UITabs
            v-model="activeTab"
            intent="neutral"
            variant="line"
            size="sm"
            :render-content="false"
            :ui="{
              root: 'w-full forced-colors:border-[CanvasText]',
              list: 'flex w-full gap-[5px] border-b border-[var(--line)] bg-[var(--wash)] px-3',
              trigger:
                'relative min-h-[42px] w-full rounded-none border-0 border-b-2 border-b-transparent bg-transparent px-[11px] text-[11px] text-[var(--color-neutral-text)] [font:inherit] cursor-pointer aria-selected:border-b-[var(--color-success-border)] aria-selected:text-[var(--ink)] aria-selected:font-[650] forced-colors:aria-selected:border-b-[CanvasText] [&>span]:ml-[5px] [&>span]:font-mono [&>span]:text-[9px] [&>span]:text-[var(--color-neutral-text)]',
            }"
          >
            <template #list>
              <UITabsTrigger value="timeline" :ui="{ root: '' }">
                Chronologie <span>06</span>
              </UITabsTrigger>
              <UITabsTrigger value="attributes" :ui="{ root: '' }">
                Attributs <span>07</span>
              </UITabsTrigger>
              <UITabsTrigger value="events" :ui="{ root: '' }">
                Événements <span>02</span>
              </UITabsTrigger>
            </template>
            <UITabsContent
              v-if="activeTab === 'timeline'"
              value="timeline"
              :ui="{ root: 'px-[15px] pb-4 pt-[15px] max-[640px]:px-[9px] max-[640px]:py-3' }"
            >
              <div class="mb-[11px] flex items-end justify-between gap-3">
                <div>
                  <h2 class="mb-[3px] text-[15px] font-semibold">Chronologie des spans</h2>
                  <p class="m-0 text-[10px] text-[var(--muted)]">
                    Décalage et durée relatifs à la trace racine
                  </p>
                </div>
                <span
                  class="flex items-center gap-[7px] font-mono text-[9px] text-[var(--muted)] max-[640px]:text-[8px] max-[380px]:hidden"
                  >0 ms
                  <i class="h-px w-[45px] bg-[var(--color-neutral-border)]" aria-hidden="true"></i>
                  842 ms</span
                >
              </div>
              <div class="border-t border-[var(--line)]">
                <UIAccordion
                  v-model="expandedSpans"
                  intent="neutral"
                  size="sm"
                  :multiple="false"
                  :collapsible="true"
                  :ui="{ root: 'span-accordion' }"
                >
                  <UIAccordionItem
                    v-for="span in spans"
                    :key="span.id"
                    :value="span.id"
                    :ui="{
                      root: 'border-b border-[var(--color-neutral-border-subtle)] last:border-b-0',
                    }"
                  >
                    <UIAccordionItemTrigger
                      :ui="{
                        root: 'grid w-full grid-cols-[23px_minmax(210px,1.3fr)_minmax(100px,1fr)_64px_65px] items-center gap-[9px] min-h-[49px] border-0 bg-[var(--paper)] px-[6px] py-[6px] text-left text-[var(--ink)] cursor-pointer hover:bg-[var(--wash)] focus-visible:relative focus-visible:z-[1] max-[640px]:grid-cols-[20px_minmax(0,1fr)_55px] max-[640px]:gap-[7px] max-[640px]:px-[5px] max-[640px]:py-2',
                      }"
                    >
                      <span
                        class="grid size-[19px] place-items-center border border-[var(--line)] font-mono text-[11px] text-[var(--color-neutral-text-muted)]"
                        aria-hidden="true"
                        >{{ expandedSpans.includes(span.id) ? '−' : '+' }}</span
                      >
                      <span class="grid min-w-0" :style="{ paddingLeft: `${span.depth * 15}px` }">
                        <span
                          class="overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[11px] text-[var(--color-neutral-text)]"
                          >{{ span.name }}</span
                        >
                        <span
                          class="flex gap-[5px] text-[9px] text-[var(--muted)] max-[640px]:overflow-hidden max-[640px]:whitespace-nowrap"
                        >
                          <span>{{ span.service }}</span>
                          <span aria-hidden="true">·</span>
                          <span>{{ span.kind }}</span>
                        </span>
                      </span>
                      <span
                        class="relative h-[9px] bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(25%-1px),var(--color-neutral-border-subtle)_calc(25%-1px),var(--color-neutral-border-subtle)_25%)] max-[640px]:col-start-2 max-[640px]:row-start-2 max-[640px]:mt-[2px] max-[640px]:w-full"
                        aria-label="Position et durée dans la trace"
                      >
                        <i
                          class="absolute top-[2px] h-[5px] min-w-1 bg-[var(--color-success-fill)]"
                          :class="`bar--${span.tone}`"
                          :style="{
                            left: `${span.start / 8.42}%`,
                            width: `${Math.max(span.duration / 8.42, 2)}%`,
                          }"
                        ></i>
                      </span>
                      <span
                        class="col-start-4 text-right font-mono text-[10px] text-[var(--color-neutral-text-subtle)] whitespace-nowrap max-[640px]:col-start-3 max-[640px]:row-start-1"
                        >{{ span.duration }} ms</span
                      >
                      <UIBadge
                        :intent="
                          span.tone === 'warning'
                            ? 'warning'
                            : span.tone === 'error'
                              ? 'error'
                              : span.tone === 'muted'
                                ? 'neutral'
                                : 'success'
                        "
                        variant="subtle"
                        size="sm"
                        :ui="{
                          root: 'justify-self-end min-h-0 gap-0 rounded-none px-[6px] py-[2px] text-[9px] font-mono whitespace-nowrap forced-colors:border-[CanvasText] max-[640px]:col-start-3 max-[640px]:row-start-2',
                        }"
                      >
                        {{ span.status }}
                      </UIBadge>
                    </UIAccordionItemTrigger>
                    <UIAccordionItemContent
                      :ui="{
                        root: 'mx-2 mb-2 ml-[38px] border-l-2 border-[var(--color-success-border)] bg-[var(--color-success-surface-subtle)] px-[10px] py-[9px] max-[640px]:ml-[30px] [&>p]:mb-[7px] [&>p]:mt-0 [&>p]:text-[11px] [&>p]:text-[var(--color-neutral-text-subtle)] [&>dl]:m-0 [&>dl]:flex [&>dl]:flex-wrap [&>dl]:gap-[15px] [&>dl>div]:flex [&>dl>div]:gap-[5px] [&>dl>div]:text-[9px] [&_dt]:text-[var(--muted)] [&_dd]:m-0 [&_dd]:font-mono [&_dd]:text-[var(--ink)]',
                      }"
                    >
                      <p>{{ span.detail }}</p>
                      <dl>
                        <div>
                          <dt>Service</dt>
                          <dd>{{ span.service }}</dd>
                        </div>
                        <div>
                          <dt>Début</dt>
                          <dd>+{{ span.start }} ms</dd>
                        </div>
                        <div>
                          <dt>Kind</dt>
                          <dd>{{ span.kind }}</dd>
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
              :ui="{ root: 'px-[15px] pb-4 pt-[15px] max-[640px]:px-[9px] max-[640px]:py-3' }"
            >
              <div class="mb-3">
                <h2 class="mb-[3px] text-[15px] font-semibold">Attributs de la trace</h2>
                <p class="m-0 text-[10px] text-[var(--muted)]">
                  Valeurs fixes du scénario de démonstration
                </p>
              </div>
              <dl
                class="m-0 border-t border-[var(--line)] [&>div]:grid [&>div]:grid-cols-[minmax(170px,0.8fr)_minmax(0,2fr)] [&>div]:gap-3 [&>div]:border-b [&>div]:border-[var(--color-neutral-border-subtle)] [&>div]:px-[5px] [&>div]:py-[9px] [&_dt]:[overflow-wrap:anywhere] [&_dd]:[overflow-wrap:anywhere] [&_dt]:m-0 [&_dd]:m-0 [&_dt_code]:font-mono [&_dt_code]:text-[10px] [&_dt_code]:text-[var(--color-neutral-text-muted)] [&_dd_code]:font-mono [&_dd_code]:text-[10px] [&_dd_code]:text-[var(--color-neutral-text)] max-[640px]:[&>div]:grid-cols-1 max-[640px]:[&>div]:gap-[3px]"
              >
                <div v-for="[key, value] in attributes" :key="key">
                  <dt>
                    <code>{{ key }}</code>
                  </dt>
                  <dd>
                    <code>{{ value }}</code>
                  </dd>
                </div>
              </dl>
            </UITabsContent>
            <UITabsContent
              v-else
              value="events"
              :ui="{ root: 'px-[15px] pb-4 pt-[15px] max-[640px]:px-[9px] max-[640px]:py-3' }"
            >
              <div class="mb-3">
                <h2 class="mb-[3px] text-[15px] font-semibold">Événements enregistrés</h2>
                <p class="m-0 text-[10px] text-[var(--muted)]">
                  Deux événements annotent le span racine.
                </p>
              </div>
              <ol
                class="m-0 grid list-none gap-0 border-t border-[var(--line)] p-0 [&>li]:grid [&>li]:grid-cols-[74px_minmax(0,1fr)_55px] [&>li]:items-start [&>li]:gap-3 [&>li]:border-b [&>li]:border-[var(--color-neutral-border-subtle)] [&>li]:px-[5px] [&>li]:py-3 [&_.event-time]:font-mono [&_.event-time]:text-[10px] [&_.event-time]:text-[var(--color-neutral-text-muted)] [&_b]:block [&_b]:font-mono [&_b]:text-[11px] [&_small]:mt-[3px] [&_small]:block [&_small]:text-[10px] [&_small]:text-[var(--muted)] max-[640px]:[&>li]:grid-cols-[55px_minmax(0,1fr)_45px] max-[640px]:[&>li]:gap-[7px]"
              >
                <li>
                  <span class="event-time">+131 ms</span>
                  <span>
                    <b>inventory.retry</b>
                    <small>Nouvelle tentative 2 sur 3 — délai 200 ms</small>
                  </span>
                  <UIBadge
                    intent="neutral"
                    variant="subtle"
                    size="sm"
                    :ui="{
                      root: 'justify-self-end rounded-none px-[5px] py-[2px] font-mono text-[9px]',
                    }"
                  >
                    INFO
                  </UIBadge>
                </li>
                <li>
                  <span class="event-time">+791 ms</span>
                  <span>
                    <b>inventory.timeout</b>
                    <small>Échec après 3 tentatives vers inventory-eu-03</small>
                  </span>
                  <UIBadge intent="error" variant="subtle" size="sm" :ui="{ root: 'event-tag' }">
                    ERROR
                  </UIBadge>
                </li>
              </ol>
            </UITabsContent>
          </UITabs>
        </section>

        <aside
          v-if="selectedSpan && activeTab === 'timeline'"
          class="mt-[9px] flex items-center gap-2 text-[10px] text-[var(--color-neutral-text-subtle)]"
        >
          <span class="font-mono text-[13px] text-[var(--color-success-text)]" aria-hidden="true"
            >↳</span
          ><span
            ><b>Span sélectionné :</b> {{ selectedSpan.name }}
            <span class="text-[var(--muted)]">dans {{ selectedSpan.service }}</span></span
          >
        </aside>
      </template>
      <footer
        class="mt-5 flex justify-between gap-3 border-t border-[var(--line)] pt-[9px] text-[10px] text-[var(--muted)] max-[640px]:flex-col"
      >
        <span
          >Ensemble de données local et déterministe <span aria-hidden="true">·</span> aucune
          requête réseau</span
        ><span
          >Trace fixe
          <code class="font-mono text-[10px] text-[var(--color-neutral-text-subtle)]"
            >tr_8f31c4a2</code
          ></span
        >
      </footer>
    </div>
  </main>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}
:global(body) {
  margin: 0;
}
.trace-page {
  --ink: var(--color-neutral-text);
  --muted: var(--color-neutral-text-muted);
  --line: var(--color-neutral-border);
  --paper: var(--color-primary-bg);
  --wash: var(--color-primary-bg-subtle);
}
:deep(.span-accordion .bar--error) {
  background: var(--color-error-fill);
}
:deep(.span-accordion .bar--warning) {
  background: var(--color-warning-fill);
}
:deep(.span-accordion .bar--muted) {
  background: var(--color-neutral-fill);
}
:deep(button:focus-visible),
:deep(a:focus-visible) {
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
</style>
