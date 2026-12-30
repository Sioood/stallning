<script setup lang="ts">
import { computed, onMounted, onUnmounted, shallowRef, useTemplateRef, watch } from 'vue'

import UIAvatar from '~ui/app/components/Avatar/index.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
import UILink from '~ui/app/components/Link.vue'
import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'

type Kind = 'Tout' | 'Traces' | 'Services' | 'Membres'
interface Result {
  category: Exclude<Kind, 'Tout'>
  description: string
  icon: string
  id: string
  title: string
  trail: string
}
const kinds: Kind[] = ['Tout', 'Traces', 'Services', 'Membres']
const kindOptions = kinds.map((kind) => ({ label: kind, value: kind }))
const results: readonly Result[] = [
  {
    category: 'Traces',
    description: 'POST /v1/checkout/confirm · Erreur 500 · 842 ms',
    icon: '[~]',
    id: 'trace-checkout',
    title: 'tr_8f31c4a2',
    trail: 'Observabilité / Traces',
  },
  {
    category: 'Services',
    description: '12 481 requêtes · Latence p95 184 ms',
    icon: '[+]',
    id: 'service-checkout',
    title: 'checkout-api',
    trail: 'Services / Production',
  },
  {
    category: 'Membres',
    description: 'Administratrice · dernière activité aujourd’hui',
    icon: 'AM',
    id: 'member-amelie',
    title: 'Amélie Martin',
    trail: 'Workspace / Membres',
  },
  {
    category: 'Traces',
    description: 'GET /v2/items · Réussi · 96 ms',
    icon: '[~]',
    id: 'trace-catalog',
    title: 'tr_7b20d19e',
    trail: 'Observabilité / Traces',
  },
  {
    category: 'Services',
    description: 'Indexation · Opérationnel · région eu-west-1',
    icon: '[+]',
    id: 'service-search',
    title: 'search-indexer',
    trail: 'Services / Production',
  },
  {
    category: 'Membres',
    description: 'Editor · équipe plateforme',
    icon: 'NB',
    id: 'member-nicolas',
    title: 'Nicolas Bernard',
    trail: 'Workspace / Membres',
  },
]
const query = shallowRef('')
const activeKind = shallowRef<Kind>('Tout')
const activeIndex = shallowRef(0)
const announcement = shallowRef('')
const searchBox = useTemplateRef<HTMLDivElement>('searchBox')
const visibleResults = computed(() => {
  const normalized = query.value.trim().toLocaleLowerCase('fr-FR')
  return results.filter(
    (result) =>
      (activeKind.value === 'Tout' || result.category === activeKind.value) &&
      (!normalized ||
        `${result.title} ${result.description} ${result.trail}`
          .toLocaleLowerCase('fr-FR')
          .includes(normalized)),
  )
})

watch(query, () => {
  activeIndex.value = 0
})

const nonTextInputTypes = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'hidden',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
])

function isTextEntryTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable || target instanceof HTMLTextAreaElement) return true
  return target instanceof HTMLInputElement && !nonTextInputTypes.has(target.type)
}

function searchInput() {
  return searchBox.value?.querySelector<HTMLInputElement>('input') ?? null
}
function chooseKind(kind: Kind) {
  activeKind.value = kind
  activeIndex.value = 0
}
function setKind(next: string | null | undefined) {
  if (next && kinds.includes(next as Kind)) {
    chooseKind(next as Kind)
  }
}
function onKeydown(event: KeyboardEvent) {
  if (
    (event.key === '/' && !isTextEntryTarget(event.target)) ||
    ((event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase() === 'k')
  ) {
    event.preventDefault()
    searchInput()?.focus()
    return
  }
  const input = searchInput()
  if (!input || document.activeElement !== input) return
  if (event.key === 'Escape') {
    event.preventDefault()
    query.value = ''
    input.blur()
    announcement.value = 'Recherche effacée'
    return
  }
  if (event.key === 'ArrowDown' && visibleResults.value.length) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % visibleResults.value.length
    return
  }
  if (event.key === 'ArrowUp' && visibleResults.value.length) {
    event.preventDefault()
    activeIndex.value =
      (activeIndex.value - 1 + visibleResults.value.length) % visibleResults.value.length
    return
  }
  if (event.key === 'Enter' && visibleResults.value[activeIndex.value]) {
    announcement.value = `${visibleResults.value[activeIndex.value].title} sélectionné`
  }
}
function selectResult(result: Result) {
  activeIndex.value = visibleResults.value.findIndex((item) => item.id === result.id)
  announcement.value = `${result.title} sélectionné`
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text">
    <header
      class="flex h-14 items-center justify-between gap-4 border-b border-neutral-border-subtle px-8 max-[640px]:px-4"
    >
      <UILink
        to="#search"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'flex items-center gap-2 text-sm font-semibold text-neutral-text no-underline hover:no-underline',
        }"
      >
        <span
          class="grid size-8 place-items-center border border-current txt-mono-caption"
          aria-hidden="true"
          >S/</span
        >
        signal atelier
      </UILink>
      <span class="txt-caption text-neutral-text-muted"
        >Workspace / <b class="font-medium text-neutral-text">Recherche</b></span
      >
      <UIAvatar name="Amélie Martin" letters-only size="sm" />
    </header>
    <div class="mx-auto max-w-[1040px] px-8 py-10 max-[640px]:px-4 max-[640px]:py-7">
      <div class="mb-7">
        <p class="txt-overline mb-2 text-neutral-text-muted">Espace de travail · Recherche</p>
        <h1 class="txt-h3 m-0">Trouvez ce que vous cherchez.</h1>
        <p class="txt-label mt-2 text-neutral-text-muted">
          Explorez les traces, services et membres de votre workspace.
        </p>
      </div>
      <div id="search" ref="searchBox" class="flex items-end gap-3">
        <label class="min-w-0 flex-1">
          <UIFormSearchInput
            v-model="query"
            label="Rechercher dans le workspace"
            placeholder="Un service, une trace, une personne…"
            :debounce="0"
            size="lg"
            :ui="{ root: 'w-full' }"
          />
        </label>
        <kbd class="kbd mb-2 hidden shrink-0 sm:inline-flex">⌘ K</kbd>
      </div>
      <UISegmentGroup
        class="mt-5"
        :model-value="activeKind"
        :options="kindOptions"
        aria-label="Filtrer les résultats"
        intent="neutral"
        size="sm"
        variant="pill-subtle"
        @value-change="setKind($event.value)"
      />
      <div
        class="mt-8 grid grid-cols-[minmax(0,1fr)_250px] items-start gap-6 max-[760px]:grid-cols-1"
      >
        <section aria-labelledby="results-heading" class="min-w-0">
          <div class="mb-3 flex items-center justify-between gap-3">
            <h2 id="results-heading" class="txt-label m-0 font-semibold">
              {{ query ? 'Résultats' : 'Récemment consultés' }}
            </h2>
            <span class="txt-caption text-neutral-text-muted">
              {{ visibleResults.length }} éléments
            </span>
          </div>
          <UICardBase
            v-if="visibleResults.length"
            intent="neutral"
            variant="default"
            :ui="{ root: 'overflow-hidden', body: 'p-0' }"
          >
            <ul aria-label="Résultats de recherche" class="m-0 list-none p-0">
              <li
                v-for="(result, index) in visibleResults"
                :key="result.id"
                class="relative border-b border-neutral-border-subtle last:border-0 hover:bg-primary-surface-subtle"
                :class="index === activeIndex ? 'bg-primary-surface-subtle' : ''"
              >
                <div class="flex items-start gap-3 px-4 py-4">
                  <span
                    class="grid size-9 shrink-0 place-items-center border border-neutral-border-subtle txt-mono-caption text-neutral-text-subtle"
                    aria-hidden="true"
                    >{{ result.icon }}</span
                  >
                  <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <b class="truncate txt-label font-semibold text-neutral-text">{{
                        result.title
                      }}</b>
                      <UIBadge
                        :label="result.category"
                        intent="neutral"
                        size="sm"
                        variant="subtle"
                      />
                    </div>
                    <p class="mt-1 truncate txt-caption text-neutral-text-muted">
                      {{ result.description }}
                    </p>
                  </div>
                  <span class="hidden shrink-0 txt-caption text-neutral-text-muted sm:block">
                    {{ result.trail }}
                  </span>
                  <span aria-hidden="true" class="shrink-0 text-neutral-text-muted">↗</span>
                </div>
                <UIButton
                  type="button"
                  intent="neutral"
                  variant="ghost"
                  size="sm"
                  class="absolute inset-0 h-full min-h-0 w-full rounded-none border-0 p-0 hover:bg-transparent active:bg-transparent focus-visible:ring-inset"
                  :aria-label="`Sélectionner ${result.title}`"
                  @mouseenter="activeIndex = index"
                  @focus="activeIndex = index"
                  @click="selectResult(result)"
                />
              </li>
            </ul>
          </UICardBase>
          <UICardBase v-else intent="neutral" variant="subtle" size="md">
            <div class="flex min-h-48 flex-col items-center justify-center gap-2 text-center">
              <span class="txt-h4" aria-hidden="true">⌕</span>
              <p class="m-0 txt-label font-semibold text-neutral-text">Aucun résultat</p>
              <p class="m-0 max-w-sm txt-caption text-neutral-text-muted">
                Essayez un autre terme ou choisissez une catégorie différente.
              </p>
            </div>
          </UICardBase>
        </section>
        <aside aria-labelledby="search-tips-heading" class="min-w-0">
          <UICardBase intent="neutral" variant="subtle" size="md" :ui="{ root: 'h-full' }">
            <h2 id="search-tips-heading" class="txt-overline m-0 mb-3 text-neutral-text-subtle">
              Astuces de recherche
            </h2>
            <ul class="m-0 flex list-none flex-col gap-2.5 p-0">
              <li class="flex items-center gap-1.5 txt-caption text-neutral-text">
                <kbd class="kbd">/</kbd><span>Accéder à la recherche</span>
              </li>
              <li class="flex items-center gap-1.5 txt-caption text-neutral-text">
                <kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd><span>Parcourir les résultats</span>
              </li>
              <li class="flex items-center gap-1.5 txt-caption text-neutral-text">
                <kbd class="kbd">Entrée</kbd><span>Sélectionner un résultat</span>
              </li>
              <li class="flex items-center gap-1.5 txt-caption text-neutral-text">
                <kbd class="kbd">Échap</kbd><span>Effacer la recherche</span>
              </li>
            </ul>
            <p
              class="mt-4 mb-0 border-t border-neutral-border-subtle pt-3 txt-caption leading-5 text-neutral-text-muted"
            >
              La recherche couvre le nom, les détails et l’emplacement de chaque élément.
            </p>
          </UICardBase>
        </aside>
      </div>
    </div>
    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
  </main>
</template>
