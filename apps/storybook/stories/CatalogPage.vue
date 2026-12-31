<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import UILink from '~ui/app/components/Link.vue'
import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'

import type { SelectItem } from '~ui/app/components/Form/Select/index.vue'

type Category = 'Tous' | 'Observabilité' | 'Données' | 'Sécurité' | 'Productivité'
interface Product {
  category: Exclude<Category, 'Tous'>
  description: string
  id: string
  name: string
  price: string
  rating: string
  icon: string
  featured?: boolean
}
const products: readonly Product[] = [
  {
    category: 'Observabilité',
    description: 'Suivi des performances applicatives en temps réel.',
    featured: true,
    icon: '◉',
    id: 'p-01',
    name: 'Signal',
    price: 'Inclus',
    rating: '4,9',
  },
  {
    category: 'Données',
    description: 'Explorez et visualisez vos données métier.',
    icon: '◇',
    id: 'p-02',
    name: 'Atlas',
    price: '12 € / mois',
    rating: '4,8',
  },
  {
    category: 'Sécurité',
    description: 'Détectez les risques et protégez vos accès.',
    featured: true,
    icon: '⬡',
    id: 'p-03',
    name: 'Aegis',
    price: '8 € / mois',
    rating: '4,9',
  },
  {
    category: 'Productivité',
    description: 'Automatisez vos tâches récurrentes sans code.',
    icon: '✳',
    id: 'p-04',
    name: 'Pulse',
    price: '6 € / mois',
    rating: '4,7',
  },
  {
    category: 'Observabilité',
    description: 'Reliez les événements à travers vos services.',
    icon: '⌁',
    id: 'p-05',
    name: 'Trace',
    price: 'Inclus',
    rating: '4,8',
  },
  {
    category: 'Données',
    description: 'Synchronisez vos outils et vos sources.',
    icon: '⇄',
    id: 'p-06',
    name: 'Relay',
    price: '9 € / mois',
    rating: '4,6',
  },
]
const categories: Category[] = ['Tous', 'Observabilité', 'Données', 'Sécurité', 'Productivité']
const categoryOptions = categories.map((item) => ({ label: item, value: item }))
const navItems = [
  { current: false, href: '#catalog-title', label: 'Vue d’ensemble' },
  { current: true, href: '#catalog-title', label: 'Catalogue' },
  { current: false, href: '#installed', label: 'Mes outils', showCount: true },
]
const category = shallowRef<Category>('Tous')
const query = shallowRef('')
const sortOrder = shallowRef<string[]>(['recommended'])
const sortOptions: SelectItem[] = [
  { label: 'Recommandés', value: 'recommended' },
  { label: 'Nom (A à Z)', value: 'name' },
]
const installed = shallowRef<string[]>(['p-01'])
const announcement = shallowRef('')
const visibleProducts = computed(() => {
  const normalized = query.value.trim().toLocaleLowerCase('fr-FR')
  const results = products.filter(
    (product) =>
      (category.value === 'Tous' || product.category === category.value) &&
      (!normalized ||
        `${product.name} ${product.category} ${product.description}`
          .toLocaleLowerCase('fr-FR')
          .includes(normalized)),
  )
  return sortOrder.value[0] === 'name'
    ? [...results].sort((a, b) => a.name.localeCompare(b.name, 'fr'))
    : results
})
function setCategory(next: string | null | undefined) {
  if (next && categories.includes(next as Category)) {
    category.value = next as Category
  }
}

function resetFilters() {
  category.value = 'Tous'
  query.value = ''
  sortOrder.value = ['recommended']
}

function toggleInstall(product: Product) {
  if (installed.value.includes(product.id)) {
    installed.value = installed.value.filter((id) => id !== product.id)
    announcement.value = `${product.name} retiré de vos outils.`
  } else {
    installed.value = [...installed.value, product.id]
    announcement.value = `${product.name} ajouté à vos outils.`
  }
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="catalog-title">
    <div
      class="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-8"
    >
      <aside class="min-w-0">
        <div class="flex flex-col gap-4 lg:sticky lg:top-6 lg:gap-8">
          <div
            class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 lg:flex-col lg:items-stretch lg:justify-start lg:gap-8"
          >
            <UILink
              to="#catalog-title"
              intent="neutral"
              variant="ghost"
              :ui="{
                root: 'flex min-h-6 items-center gap-3 text-neutral-text no-underline hover:no-underline',
              }"
              ><span
                class="grid size-10 place-items-center rounded-lg bg-primary-fill-subtle font-semibold text-primary-text"
                aria-hidden="true"
                >NS</span
              ><span
                ><span class="txt-label block">Northstar Studio</span
                ><span class="txt-caption block text-neutral-text-muted"
                  >Espace de travail</span
                ></span
              ></UILink
            >
            <nav
              aria-label="Navigation principale"
              class="flex flex-wrap items-center gap-1 lg:flex-col lg:items-stretch"
            >
              <UILink
                v-for="item in navItems"
                :key="item.label"
                :to="item.href"
                :aria-current="item.current ? 'page' : undefined"
                intent="neutral"
                variant="ghost"
                :ui="{
                  root: item.current
                    ? 'inline-flex min-h-8 items-center rounded-sm bg-primary-surface-subtle px-3 py-2 txt-caption font-medium text-primary-text no-underline hover:no-underline'
                    : 'inline-flex min-h-8 items-center rounded-sm px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:no-underline',
                }"
                >{{ item.label
                }}<UIBadge
                  v-if="item.showCount"
                  class="ml-1"
                  intent="neutral"
                  :label="String(installed.length)"
                  size="sm"
                  variant="subtle"
                  :ui="{ root: 'min-h-0 gap-0 px-1.5 py-0.5' }"
              /></UILink>
            </nav>
          </div>
          <UICardBase intent="neutral" variant="subtle" size="sm"
            ><p class="txt-caption text-neutral-text-subtle">Espace actuel</p>
            <p class="mt-1 txt-label text-neutral-text">Northstar Studio</p>
            <p class="mt-1 txt-caption text-neutral-text-muted">
              Forfait Équipe · 12 membres
            </p></UICardBase
          >
        </div>
      </aside>
      <section class="min-w-0">
        <header class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="txt-overline mb-1 text-neutral-text-muted">OUTILS ET INTÉGRATIONS</p>
            <h1 id="catalog-title" class="txt-h4 text-neutral-text">Catalogue</h1>
            <p class="mt-1 txt-caption text-neutral-text-subtle">
              Découvrez les outils conçus pour faire avancer votre équipe.
            </p>
          </div>
          <UIButton type="button" intent="neutral" variant="subtle" size="sm" @click="resetFilters"
            >Réinitialiser</UIButton
          >
        </header>
        <UICardBase intent="neutral" variant="subtle" size="sm" :ui="{ root: 'mt-6' }"
          ><div class="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <UIFormSearchInput
              id="catalog-search"
              v-model="query"
              :debounce="0"
              label="Rechercher dans le catalogue"
              placeholder="Rechercher un outil…"
            />
            <div class="flex min-w-0 flex-col gap-2 md:min-w-44">
              <label
                id="catalog-sort-label"
                class="txt-caption text-primary-text"
                for="catalog-sort-trigger"
                >Trier par</label
              >
              <UIFormSelect
                v-model="sortOrder"
                :items="sortOptions"
                id="catalog-sort"
                :ids="{ label: 'catalog-sort-label', trigger: 'catalog-sort-trigger' }"
                size="sm"
                :portalled="false"
              />
            </div>
          </div>
          <div class="mt-4 overflow-x-auto pb-1">
            <UISegmentGroup
              :model-value="category"
              :options="categoryOptions"
              aria-label="Catégories"
              intent="neutral"
              size="sm"
              variant="pill-subtle"
              @value-change="setCategory($event.value)"
            /></div
        ></UICardBase>
        <div class="mb-3 mt-6 flex items-center justify-between">
          <h2 class="txt-label text-neutral-text">Outils disponibles</h2>
          <span class="txt-caption text-neutral-text-muted"
            >{{ visibleProducts.length }} résultat{{
              visibleProducts.length === 1 ? '' : 's'
            }}</span
          >
        </div>
        <div v-if="visibleProducts.length" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <UICardBase
            v-for="product in visibleProducts"
            :key="product.id"
            intent="neutral"
            variant="default"
            size="sm"
            :ui="{
              root: 'flex h-full flex-col',
              body: 'flex flex-1 flex-col p-4 sm:p-5',
            }"
            ><div class="flex items-start justify-between gap-3">
              <span
                class="grid size-11 place-items-center rounded-lg bg-primary-surface-subtle txt-h5 text-primary-text"
                aria-hidden="true"
                >{{ product.icon }}</span
              ><UIBadge
                v-if="product.featured"
                intent="success"
                label="Populaire"
                size="sm"
                variant="subtle"
              />
            </div>
            <div class="mt-4 flex-1">
              <p class="txt-caption text-neutral-text-muted">{{ product.category }}</p>
              <h3 class="mt-1 txt-h5 text-neutral-text">{{ product.name }}</h3>
              <p class="mt-2 min-h-12 txt-caption text-neutral-text-subtle">
                {{ product.description }}
              </p>
            </div>
            <div class="mt-4 flex items-center justify-between border-t border-neutral-border pt-3">
              <span class="txt-label text-neutral-text">{{ product.price }}</span
              ><span class="txt-caption text-neutral-text-subtle" aria-hidden="true"
                >★ {{ product.rating }}</span
              ><span class="sr-only">Note {{ product.rating }} sur 5</span>
            </div>
            <UIButton
              class="mt-4 w-full"
              type="button"
              size="sm"
              :intent="installed.includes(product.id) ? 'neutral' : 'primary'"
              :variant="installed.includes(product.id) ? 'subtle' : 'default'"
              :aria-pressed="installed.includes(product.id)"
              @click="toggleInstall(product)"
              >{{
                installed.includes(product.id) ? 'Ajouté à mes outils' : 'Ajouter à mes outils'
              }}</UIButton
            ></UICardBase
          >
        </div>
        <UICardBase
          v-else
          intent="neutral"
          variant="subtle"
          size="sm"
          :ui="{ body: 'py-10 text-center' }"
          ><p class="txt-label text-neutral-text">Aucun outil trouvé</p>
          <p class="mt-1 txt-caption text-neutral-text-subtle">
            Modifiez votre recherche ou choisissez une autre catégorie.
          </p></UICardBase
        >
        <section id="installed" class="mt-6" aria-labelledby="installed-title">
          <UICardBase intent="neutral" variant="subtle" size="sm"
            ><div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="installed-title" class="txt-label text-neutral-text">Mes outils</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  {{ installed.length }} outil{{ installed.length === 1 ? '' : 's' }} ajouté{{
                    installed.length === 1 ? '' : 's'
                  }}
                  à votre espace.
                </p>
              </div>
              <div class="flex flex-wrap gap-2">
                <UIBadge
                  v-for="id in installed"
                  :key="id"
                  intent="primary"
                  :label="products.find((product) => product.id === id)?.name ?? ''"
                  size="sm"
                  variant="subtle"
                />
              </div></div
          ></UICardBase>
        </section>
        <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
      </section>
    </div>
  </main>
</template>
