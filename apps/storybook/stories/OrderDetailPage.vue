<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UILink from '~ui/app/components/Link.vue'

type PageState = 'ready' | 'loading' | 'empty' | 'error'

const props = withDefaults(defineProps<{ state?: PageState }>(), { state: 'ready' })
const emit = defineEmits<{ retry: [] }>()
const pageState = shallowRef<PageState>(props.state)
const copied = shallowRef(false)
const copyFailed = shallowRef(false)
const isReady = computed(() => pageState.value === 'ready')
const items = [
  { detail: 'Toile · Naturel', mark: 'T', name: 'Everyday Tote', price: '$48.00', quantity: 1 },
  {
    detail: 'Lot de 2 · Craie',
    mark: 'C',
    name: 'Stoneware Cup Set',
    price: '$64.00',
    quantity: 2,
  },
]
const events = [
  { current: true, date: 'Aujourd’hui, 10:42', note: 'Déposé devant la porte', title: 'Livré' },
  {
    current: false,
    date: 'Hier, 18:18',
    note: 'Votre colis est en route',
    title: 'En cours de livraison',
  },
  {
    current: false,
    date: '17 juin, 08:05',
    note: 'Parti du centre régional',
    title: 'En transit',
  },
  {
    current: false,
    date: '16 juin, 14:31',
    note: 'Nous préparons votre commande',
    title: 'Commande confirmée',
  },
]

watch(
  () => props.state,
  (state) => {
    pageState.value = state
  },
)

async function copyOrderNumber() {
  copied.value = false
  copyFailed.value = false

  try {
    await navigator.clipboard.writeText('AU-10482')
    copied.value = true
  } catch {
    copyFailed.value = true
  }
}

function retry() {
  emit('retry')
  pageState.value = 'ready'
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text">
    <header
      class="flex h-16 items-center justify-between gap-4 border-b border-neutral-border-subtle px-4 sm:px-8"
    >
      <UILink
        to="#orders"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'flex w-fit items-center gap-2 txt-label font-semibold text-neutral-text no-underline hover:no-underline',
        }"
      >
        <span
          class="grid size-8 place-items-center rounded-full bg-neutral-fill-subtle txt-caption text-neutral-text"
          aria-hidden="true"
          >A</span
        >
        AUREL STUDIO
      </UILink>
      <nav
        class="flex gap-3 txt-caption text-neutral-text-subtle sm:gap-6 sm:text-label sm:leading-label"
        aria-label="Navigation principale"
      >
        <UILink
          to="#shop"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Boutique</UILink
        >
        <UILink
          to="#orders"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Mon compte</UILink
        >
        <UILink
          to="#bag"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Panier (2)</UILink
        >
      </nav>
    </header>

    <div class="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-8 sm:pt-10">
      <nav class="mb-7" aria-label="Fil d’Ariane">
        <ol class="flex flex-wrap items-center gap-2 txt-caption text-neutral-text-subtle">
          <li>
            <UILink
              to="#account"
              intent="neutral"
              variant="ghost"
              :ui="{
                root: 'text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
              }"
              >Mon compte</UILink
            >
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" class="text-neutral-text">Détails de la commande</li>
        </ol>
      </nav>
      <template v-if="isReady">
        <section
          class="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5"
          aria-labelledby="order-title"
        >
          <div class="min-w-0">
            <p class="txt-overline mb-2 text-neutral-text-subtle">
              Commande passée le 16 juin 2024
            </p>
            <h1 id="order-title" class="txt-h3 text-neutral-text">Commande #AU-10482</h1>
            <p class="mt-2 txt-label text-neutral-text-subtle">
              Un petit plaisir pour tous les jours.
            </p>
          </div>
          <UIButton
            type="button"
            intent="neutral"
            variant="subtle"
            size="sm"
            class="shrink-0"
            @click="copyOrderNumber"
            >{{
              copied
                ? 'Numéro de commande copié'
                : copyFailed
                  ? 'Impossible de copier le numéro de commande'
                  : 'Copier le numéro de commande'
            }}</UIButton
          >
        </section>

        <div
          class="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]"
        >
          <div class="grid min-w-0 grid-cols-1 gap-6">
            <UICardBase
              variant="default"
              intent="neutral"
              size="md"
              :ui="{ root: 'min-w-0 overflow-hidden', body: 'p-0' }"
            >
              <div
                class="flex flex-col gap-3 border-b border-neutral-border-subtle px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div class="min-w-0">
                  <h2 class="txt-h6 text-neutral-text">Statut d’expédition</h2>
                  <p class="mt-1 txt-caption text-neutral-text-subtle">
                    Numéro de suivi
                    <span class="txt-mono-caption text-neutral-text">1Z 84X 92W 03 4412 08</span>
                  </p>
                </div>
                <UIBadge intent="success" variant="subtle" size="sm" label="Livré" />
              </div>
              <div class="px-4 py-5 sm:px-5">
                <div class="mb-6 flex items-center gap-3">
                  <span
                    class="grid size-10 shrink-0 place-items-center rounded-full bg-success-surface-subtle txt-label text-success-text"
                    aria-hidden="true"
                    >✓</span
                  >
                  <div>
                    <p class="txt-label font-semibold text-neutral-text">Livré aujourd’hui</p>
                    <p class="mt-1 txt-caption text-neutral-text-subtle">
                      Votre commande est arrivée à 10:42
                    </p>
                  </div>
                </div>
                <ol
                  class="m-0 border-l border-neutral-border-subtle pl-5"
                  aria-label="Étapes de l’expédition"
                >
                  <li
                    v-for="(event, index) in events"
                    :key="event.title"
                    class="relative pb-5 last:pb-0"
                  >
                    <span
                      class="absolute top-1.5 -left-[25px] size-2 rounded-full border border-neutral-border bg-neutral-bg"
                      :class="
                        event.current || index === 1 ? 'border-success-border bg-success-fill' : ''
                      "
                      aria-hidden="true"
                    ></span>
                    <div class="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
                      <div>
                        <p class="txt-label font-medium text-neutral-text">{{ event.title }}</p>
                        <p class="mt-1 txt-caption text-neutral-text-subtle">{{ event.note }}</p>
                      </div>
                      <time class="shrink-0 txt-caption text-neutral-text-subtle">{{
                        event.date
                      }}</time>
                    </div>
                  </li>
                </ol>
              </div>
            </UICardBase>

            <UICardBase
              variant="default"
              intent="neutral"
              size="md"
              :ui="{ root: 'min-w-0 overflow-hidden', body: 'p-0' }"
            >
              <div
                class="flex items-center justify-between border-b border-neutral-border-subtle px-4 py-4 sm:px-5"
              >
                <h2 class="txt-h6 text-neutral-text">Articles de cette commande</h2>
                <span class="txt-caption text-neutral-text-subtle">3 articles</span>
              </div>
              <ul class="m-0 list-none divide-y divide-neutral-border-subtle px-4 sm:px-5">
                <li v-for="item in items" :key="item.name" class="flex items-center gap-4 py-4">
                  <div
                    class="grid size-14 shrink-0 place-items-center bg-neutral-surface-subtle txt-h5 text-neutral-text-subtle"
                    aria-hidden="true"
                  >
                    {{ item.mark }}
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="truncate txt-label font-medium text-neutral-text">{{ item.name }}</p>
                    <p class="mt-1 txt-caption text-neutral-text-subtle">
                      {{ item.detail }} · Qté {{ item.quantity }}
                    </p>
                  </div>
                  <span class="txt-label font-medium tabular-nums text-neutral-text">{{
                    item.price
                  }}</span>
                </li>
              </ul>
            </UICardBase>
          </div>
          <aside class="grid gap-6" aria-label="Informations sur la commande">
            <UICardBase variant="default" intent="neutral" size="md">
              <h2 class="txt-h6 text-neutral-text">Récapitulatif</h2>
              <dl class="mt-5 grid gap-3 txt-label">
                <div class="flex justify-between gap-3">
                  <dt class="text-neutral-text-subtle">Sous-total</dt>
                  <dd class="m-0 tabular-nums">$112.00</dd>
                </div>
                <div class="flex justify-between gap-3">
                  <dt class="text-neutral-text-subtle">Livraison</dt>
                  <dd class="m-0">Offerte</dd>
                </div>
                <div class="flex justify-between gap-3">
                  <dt class="text-neutral-text-subtle">Taxes</dt>
                  <dd class="m-0 tabular-nums">$9.24</dd>
                </div>
                <div
                  class="mt-1 flex justify-between gap-3 border-t border-neutral-border-subtle pt-4 font-semibold"
                >
                  <dt>Total payé</dt>
                  <dd class="m-0 tabular-nums">$121.24</dd>
                </div>
              </dl>
              <p class="mt-5 txt-caption text-neutral-text-subtle">
                Payé avec Visa se terminant par
                <span class="font-medium text-neutral-text">4242</span>
              </p>
            </UICardBase>
            <UICardBase variant="default" intent="neutral" size="md">
              <h2 class="txt-h6 text-neutral-text">Livré à</h2>
              <address class="mt-4 txt-label leading-6 text-neutral-text-subtle not-italic">
                Morgan Lee<br />1248 Garden Street, app. 3<br />Brooklyn, NY 11222<br />États-Unis
              </address>
              <UILink
                to="mailto:help@aurel.example"
                external
                target="_self"
                intent="primary"
                :ui="{ root: 'mt-4 inline-block txt-label' }"
                >Besoin d’aide pour cette commande ?</UILink
              >
            </UICardBase>
            <div class="grid gap-3">
              <UIButton type="button" intent="neutral" variant="default" size="md"
                >Voir les nouveautés</UIButton
              >
              <p class="m-0 text-center txt-caption text-neutral-text-subtle">
                Retours acceptés jusqu’au 16 juillet 2024.
              </p>
            </div>
          </aside>
        </div>
      </template>
      <UICardBase
        v-else
        intent="neutral"
        variant="subtle"
        class="min-h-105"
        :ui="{
          body: 'grid min-h-105 place-content-center justify-items-center px-4 py-10 text-center sm:px-6',
        }"
        aria-live="polite"
      >
        <template v-if="pageState === 'loading'">
          <span
            class="mb-4 size-8 animate-pulse rounded-full bg-neutral-fill-subtle motion-reduce:animate-none"
            aria-hidden="true"
          ></span>
          <h1 class="txt-h5 text-neutral-text">Chargement de votre commande</h1>
          <p class="mt-2 txt-label text-neutral-text-subtle">
            Un instant, nous rassemblons les détails.
          </p>
        </template>
        <template v-else-if="pageState === 'empty'">
          <span class="mb-4 txt-h4 text-neutral-text-muted" aria-hidden="true">—</span>
          <h1 class="txt-h5 text-neutral-text">Commande introuvable</h1>
          <p class="mt-2 txt-label text-neutral-text-subtle">
            Cette commande a peut-être été supprimée ou le lien a expiré.
          </p>
        </template>
        <template v-else>
          <h1 class="sr-only">Nous n’avons pas pu charger cette commande</h1>
          <UIAlert
            type="error"
            class="w-full max-w-xl text-left"
            title="Nous n’avons pas pu charger cette commande"
            description="Veuillez réessayer dans quelques instants."
          >
            <template #content>
              <UIButton
                class="mt-3"
                type="button"
                intent="neutral"
                variant="subtle"
                size="sm"
                @click="retry"
                >Réessayer</UIButton
              >
            </template>
          </UIAlert>
        </template>
      </UICardBase>
      <footer
        class="mt-10 border-t border-neutral-border-subtle pt-5 txt-caption text-neutral-text-subtle"
      >
        Aurel Studio <span class="px-1" aria-hidden="true">·</span> Fabriqué avec soin, pour durer.
      </footer>
    </div>
  </main>
</template>
