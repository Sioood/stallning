<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'
import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'

type MediaTone = 'blue' | 'peach' | 'lilac' | 'mint' | 'gold' | 'rose'

interface MediaItem {
  category: 'Image' | 'Vidéo' | 'Document'
  date: string
  id: string
  name: string
  size: string
  tone: MediaTone
}

type MediaFilter = 'Tout' | MediaItem['category']

const media: readonly MediaItem[] = [
  {
    category: 'Image',
    date: '18 juin 2024',
    id: 'media-01',
    name: 'Campagne été · hero',
    size: '2,4 Mo',
    tone: 'blue',
  },
  {
    category: 'Vidéo',
    date: '17 juin 2024',
    id: 'media-02',
    name: 'Présentation produit',
    size: '18,2 Mo',
    tone: 'peach',
  },
  {
    category: 'Image',
    date: '16 juin 2024',
    id: 'media-03',
    name: 'Identité · variations',
    size: '1,8 Mo',
    tone: 'lilac',
  },
  {
    category: 'Document',
    date: '14 juin 2024',
    id: 'media-04',
    name: 'Guide de marque 2024',
    size: '840 Ko',
    tone: 'mint',
  },
  {
    category: 'Image',
    date: '12 juin 2024',
    id: 'media-05',
    name: 'Portrait équipe',
    size: '3,1 Mo',
    tone: 'gold',
  },
  {
    category: 'Vidéo',
    date: '10 juin 2024',
    id: 'media-06',
    name: 'Studio · coulisses',
    size: '24,6 Mo',
    tone: 'rose',
  },
]
const filters: MediaFilter[] = ['Tout', 'Image', 'Vidéo', 'Document']
const filterOptions = filters.map((filter) => ({ label: filter, value: filter }))
const toneGradients: Record<MediaTone, string> = {
  blue: 'bg-linear-to-br from-blue-surface via-blue-surface-subtle to-orange-surface-subtle',
  gold: 'bg-linear-to-br from-yellow-surface via-yellow-surface-subtle to-neutral-surface-subtle',
  lilac: 'bg-linear-to-br from-purple-surface via-purple-surface-subtle to-pink-surface-subtle',
  mint: 'bg-linear-to-br from-green-surface via-green-surface-subtle to-yellow-surface-subtle',
  peach: 'bg-linear-to-br from-orange-surface via-orange-surface-subtle to-yellow-surface-subtle',
  rose: 'bg-linear-to-br from-pink-surface via-pink-surface-subtle to-orange-surface-subtle',
}
const activeFilter = shallowRef<MediaFilter>('Tout')
const query = shallowRef('')
const announcement = shallowRef('')
const visibleMedia = computed(() => {
  const normalized = query.value.trim().toLocaleLowerCase('fr-FR')
  return media.filter((item) => {
    const matchesFilter = activeFilter.value === 'Tout' || item.category === activeFilter.value
    const matchesQuery =
      !normalized || `${item.name} ${item.category}`.toLocaleLowerCase('fr-FR').includes(normalized)
    return matchesFilter && matchesQuery
  })
})

function setFilter(next: string | null | undefined) {
  if (next && filters.includes(next as MediaFilter)) {
    activeFilter.value = next as MediaFilter
  }
}

function uploadMedia() {
  announcement.value = 'Sélecteur de fichiers prêt pour l’import.'
}

function selectMedia(item: MediaItem) {
  announcement.value = `${item.name} sélectionné.`
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text">
    <div class="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <header class="flex flex-wrap items-start justify-between gap-5">
        <div class="min-w-0">
          <p class="txt-overline mb-2 text-neutral-text-muted">
            Espace de travail · Northstar Studio
          </p>
          <h1 class="txt-h4 mb-2 text-neutral-text">Médiathèque</h1>
          <p class="txt-base max-w-2xl text-neutral-text-subtle">
            Retrouvez vos images, vidéos et documents de marque au même endroit.
          </p>
        </div>
        <UIButton intent="primary" trailing-icon="tabler:plus" @click="uploadMedia"
          >Importer des fichiers</UIButton
        >
      </header>

      <section aria-label="Résumé de la médiathèque" class="grid gap-3 sm:grid-cols-3">
        <UICardBase
          v-for="stat in [
            { label: 'Fichiers', value: '128', detail: '+ 8 ce mois-ci' },
            { label: 'Espace utilisé', value: '4,8 Go', detail: 'sur 20 Go disponibles' },
            { label: 'Dernier ajout', value: 'Aujourd’hui', detail: 'Campagne été · hero' },
          ]"
          :key="stat.label"
          variant="default"
          intent="neutral"
          size="md"
        >
          <p class="txt-caption mb-2 text-neutral-text-muted">{{ stat.label }}</p>
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <strong class="txt-h5 text-neutral-text">{{ stat.value }}</strong>
            <span class="txt-caption text-neutral-text-subtle">{{ stat.detail }}</span>
          </div>
        </UICardBase>
      </section>

      <section class="flex min-w-0 flex-col gap-5" aria-labelledby="media-heading">
        <div
          class="flex flex-col gap-4 border-b border-neutral-border-subtle pb-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h2 id="media-heading" class="txt-h6 mb-1 text-neutral-text">Tous les fichiers</h2>
            <p class="txt-caption text-neutral-text-muted">
              {{ visibleMedia.length }}
              {{ visibleMedia.length === 1 ? 'élément affiché' : 'éléments affichés' }}
            </p>
          </div>
          <label class="w-full sm:w-64">
            <UIFormSearchInput
              v-model="query"
              label="Rechercher"
              placeholder="Nom ou type de fichier"
              size="sm"
              :ui="{ root: 'w-full', input: 'txt-caption' }"
            />
          </label>
        </div>

        <UISegmentGroup
          :model-value="activeFilter"
          :options="filterOptions"
          aria-label="Filtrer les fichiers"
          intent="neutral"
          size="sm"
          variant="pill-subtle"
          @value-change="setFilter($event.value)"
        />

        <div
          v-if="visibleMedia.length"
          class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          <UICardBase
            v-for="item in visibleMedia"
            :key="item.id"
            variant="default"
            intent="neutral"
            size="md"
            :ui="{ root: 'h-full overflow-hidden', body: 'flex h-full flex-col p-0' }"
          >
            <div
              class="grid aspect-[1.65] w-full place-items-center overflow-hidden"
              :class="toneGradients[item.tone]"
            >
              <div
                v-if="item.category === 'Image'"
                class="relative h-2/3 w-1/2 overflow-hidden rounded-xl border border-neutral-0/60 bg-neutral-0/20 shadow-lg"
                aria-hidden="true"
              >
                <span
                  class="absolute inset-x-3 top-[14%] h-[38%] rounded-t-full bg-neutral-0/50"
                ></span>
                <span
                  class="absolute -bottom-[22%] -left-[5%] h-[70%] w-3/4 rotate-[-24deg] rounded-full bg-primary-fill/30"
                ></span>
                <span
                  class="absolute right-[9%] bottom-[11%] size-[21%] rounded-full bg-neutral-0/55"
                ></span>
              </div>
              <div
                v-else-if="item.category === 'Vidéo'"
                class="grid size-12 place-items-center rounded-full border border-neutral-0/60 bg-neutral-0/25 text-2xl text-neutral-0 shadow-sm"
                aria-hidden="true"
              >
                ▶
              </div>
              <div
                v-else
                class="grid size-14 place-items-center rounded-xl bg-neutral-surface/80 text-neutral-text shadow-sm"
                aria-hidden="true"
              >
                <span class="txt-h6">Aa</span>
              </div>
            </div>
            <div class="flex min-w-0 flex-1 flex-col gap-3 p-4">
              <div class="flex min-w-0 items-start justify-between gap-3">
                <div class="min-w-0">
                  <h3 class="txt-label truncate text-neutral-text">{{ item.name }}</h3>
                  <p class="txt-caption mt-1 text-neutral-text-muted">{{ item.date }}</p>
                </div>
                <span class="shrink-0 txt-caption text-neutral-text-muted">
                  <span class="sr-only">Taille : </span>{{ item.size }}
                </span>
              </div>
              <div class="mt-auto flex items-center justify-between gap-2">
                <UIBadge :label="item.category" intent="neutral" size="sm" variant="subtle" />
                <UIButton
                  type="button"
                  intent="neutral"
                  variant="ghost"
                  size="sm"
                  :aria-label="`Ouvrir ${item.name}`"
                  @click="selectMedia(item)"
                >
                  Ouvrir <span aria-hidden="true">↗</span>
                </UIButton>
              </div>
            </div>
          </UICardBase>
        </div>
        <UICardBase v-else variant="subtle" intent="neutral" size="md">
          <div class="flex flex-col items-center gap-1 py-6 text-center">
            <p class="txt-label text-neutral-text">Aucun fichier trouvé</p>
            <p class="txt-caption text-neutral-text-muted">
              Essayez un autre terme ou choisissez un autre type.
            </p>
          </div>
        </UICardBase>
      </section>
      <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
    </div>
  </main>
</template>
