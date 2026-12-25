<script setup lang="ts">
import { computed, onMounted, onUnmounted, shallowRef, useTemplateRef } from 'vue'

import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'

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

function chooseKind(kind: Kind) {
  activeKind.value = kind
  activeIndex.value = 0
}
function onKeydown(event: KeyboardEvent) {
  if (
    (event.key === '/' && !(event.target instanceof HTMLInputElement)) ||
    ((event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase() === 'k')
  ) {
    event.preventDefault()
    searchBox.value?.querySelector('input')?.focus()
    return
  }
  if (event.key === 'Escape') {
    query.value = ''
    searchBox.value?.querySelector('input')?.blur()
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
  <main
    class="search-page min-h-screen bg-[var(--color-primary-bg)] text-[var(--color-neutral-text)] [--line:var(--color-neutral-border)] [--wash:var(--color-primary-bg-subtle)] [--muted:var(--color-neutral-text-muted)]"
  >
    <header
      class="topbar flex h-14 items-center justify-between border-b border-[var(--line)] px-8 max-[640px]:px-4"
    >
      <a
        class="brand flex items-center gap-2 text-sm font-semibold text-[var(--color-neutral-text)] no-underline"
        href="#search"
        ><span class="grid size-8 place-items-center border border-current font-mono">S/</span>
        signal atelier</a
      ><span class="text-xs text-[var(--muted)]"
        >Workspace / <b class="font-medium text-[var(--color-neutral-text)]">Recherche</b></span
      ><span
        class="grid size-8 place-items-center rounded-full bg-[var(--color-primary-fill-subtle)] text-xs font-semibold"
        >AM</span
      >
    </header>
    <div class="mx-auto max-w-[1040px] px-8 py-10 max-[640px]:px-4 max-[640px]:py-7">
      <div class="mb-7">
        <p class="mb-2 text-xs font-medium tracking-wide text-[var(--muted)]">
          ESPACE DE TRAVAIL · RECHERCHE
        </p>
        <h1 class="m-0 text-[30px] font-semibold tracking-tight">Trouvez ce que vous cherchez.</h1>
        <p class="mt-2 text-sm text-[var(--muted)]">
          Explorez les traces, services et membres de votre workspace.
        </p>
      </div>
      <div
        ref="searchBox"
        class="search-box flex min-h-[58px] items-center gap-3 border border-[var(--line)] bg-[var(--color-primary-bg)] px-4 shadow-sm focus-within:border-[var(--color-primary-border)]"
      >
        <span class="text-lg text-[var(--muted)]" aria-hidden="true">⌕</span>
        <label class="min-w-0 flex-1">
          <span class="sr-only">Rechercher dans le workspace</span>
          <UIFormSearchInput
            v-model="query"
            placeholder="Un service, une trace, une personne…"
            :debounce="0"
            :ui="{ input: 'min-w-0 bg-transparent text-base' }"
            @update:model-value="activeIndex = 0"
          />
        </label>
        <kbd
          class="hidden rounded border border-[var(--line)] px-2 py-1 text-[10px] text-[var(--muted)] sm:inline"
          >⌘ K</kbd
        >
      </div>
      <div
        class="mt-5 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filtrer les résultats"
      >
        <UIButton
          v-for="kind in kinds"
          :key="kind"
          class="filter-chip"
          :class="{ selected: activeKind === kind }"
          :aria-pressed="activeKind === kind"
          type="button"
          variant="subtle"
          :intent="activeKind === kind ? 'primary' : 'neutral'"
          size="sm"
          @click="chooseKind(kind)"
        >
          {{ kind
          }}<span v-if="kind === 'Tout'" class="ml-1 opacity-70">{{ visibleResults.length }}</span>
        </UIButton>
      </div>
      <div
        class="mt-8 grid grid-cols-[minmax(0,1fr)_250px] items-start gap-6 max-[760px]:grid-cols-1"
      >
        <section aria-labelledby="results-heading">
          <div class="mb-3 flex items-center justify-between">
            <h2 id="results-heading" class="m-0 text-sm font-semibold">
              {{ query ? 'Résultats' : 'Récemment consultés' }}
            </h2>
            <span class="text-xs text-[var(--muted)]">{{ visibleResults.length }} éléments</span>
          </div>
          <UICardBase
            v-if="visibleResults.length"
            class="result-list overflow-hidden p-0"
            role="listbox"
            aria-label="Résultats de recherche"
            ><UIButton
              v-for="(result, index) in visibleResults"
              :key="result.id"
              class="result-row flex w-full items-center gap-3 border-b border-[var(--line)] px-4 py-4 text-left last:border-0"
              :class="{ highlighted: index === activeIndex }"
              type="button"
              role="option"
              :aria-selected="index === activeIndex"
              @mouseenter="activeIndex = index"
              @click="selectResult(result)"
            >
              <span class="result-icon">{{ result.icon }}</span
              ><span class="min-w-0 flex-1"
                ><span class="flex flex-wrap items-center gap-2"
                  ><b class="truncate text-sm font-semibold">{{ result.title }}</b
                  ><span class="category-tag">{{ result.category }}</span></span
                ><span class="mt-1 block truncate text-xs text-[var(--muted)]">{{
                  result.description
                }}</span></span
              ><span class="hidden text-[11px] text-[var(--muted)] sm:block">{{
                result.trail
              }}</span
              ><span aria-hidden="true" class="text-[var(--muted)]">↗</span>
            </UIButton></UICardBase
          >
          <UICardBase v-else class="empty-state"
            ><span class="text-2xl" aria-hidden="true">⌕</span><b>Aucun résultat</b>
            <p>Essayez un autre terme ou choisissez une catégorie différente.</p></UICardBase
          >
        </section>
        <aside
          class="tips-panel border border-[var(--line)] bg-[var(--wash)] p-4"
          aria-label="Astuces de recherche"
        >
          <p class="mb-3 mt-0 text-xs font-bold tracking-wide">ASTUCES DE RECHERCHE</p>
          <div class="tip"><kbd>/</kbd><span>Accéder à la recherche</span></div>
          <div class="tip"><kbd>↑</kbd><kbd>↓</kbd><span>Parcourir les résultats</span></div>
          <div class="tip"><kbd>Entrée</kbd><span>Sélectionner un résultat</span></div>
          <div class="tip"><kbd>Échap</kbd><span>Effacer la recherche</span></div>
          <div
            class="mt-4 border-t border-[var(--line)] pt-3 text-xs leading-5 text-[var(--muted)]"
          >
            La recherche couvre le nom, les détails et l’emplacement de chaque élément.
          </div>
        </aside>
      </div>
    </div>
    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
  </main>
</template>

<style scoped>
.result-row {
  justify-content: flex-start;
  background: var(--color-primary-bg);
  color: var(--color-neutral-text);
  text-align: left;
}
.result-row:hover,
.result-row.highlighted {
  background: var(--wash);
}
.result-icon {
  display: grid;
  width: 36px;
  height: 36px;
  flex: none;
  place-items: center;
  border: 1px solid var(--line);
  font-family: ui-monospace, monospace;
  font-size: 11px;
}
.category-tag {
  border: 1px solid var(--line);
  padding: 2px 6px;
  color: var(--muted);
  font-size: 10px;
}
.tips-panel {
  color: var(--color-neutral-text);
}
.tip {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 11px 0;
  font-size: 11px;
}
.tip span {
  margin-left: 4px;
}
.tip kbd {
  border: 1px solid var(--line);
  border-radius: 3px;
  background: var(--color-primary-bg);
  padding: 3px 6px;
  color: var(--muted);
  font: inherit;
  font-size: 10px;
}

.empty-state {
  display: flex;
  min-height: 190px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
}
.empty-state p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.search-page :focus-visible {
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
  .filter-chip,
  .result-row {
    border: 1px solid CanvasText;
  }
}
</style>
