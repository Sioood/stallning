<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'

interface MediaItem {
  category: 'Image' | 'Vidéo' | 'Document'
  date: string
  id: string
  name: string
  size: string
  tone: 'blue' | 'peach' | 'lilac' | 'mint' | 'gold' | 'rose'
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
            ESPACE DE TRAVAIL · NORTHSTAR STUDIO
          </p>
          <h1 class="txt-h4 mb-2 text-neutral-text">Médiathèque</h1>
          <p class="txt-body max-w-2xl text-neutral-text-subtle">
            Retrouvez vos images, vidéos et documents de marque au même endroit.
          </p>
        </div>
        <UIButton intent="primary" @click="uploadMedia"
          >Importer des fichiers <span aria-hidden="true">＋</span></UIButton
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
          <div class="w-full max-w-xs sm:w-64">
            <UIFormSearchInput
              v-model="query"
              label="Rechercher"
              placeholder="Nom ou type de fichier"
              size="sm"
              :ui="{ input: 'txt-caption', root: 'w-full' }"
            />
          </div>
        </div>

        <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrer les fichiers">
          <UIButton
            v-for="filter in filters"
            :key="filter"
            :intent="activeFilter === filter ? 'primary' : 'neutral'"
            :variant="activeFilter === filter ? 'solid' : 'subtle'"
            size="sm"
            :aria-pressed="activeFilter === filter"
            @click="activeFilter = filter"
            >{{ filter }}</UIButton
          >
        </div>

        <div
          v-if="visibleMedia.length"
          class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          <UICardBase
            v-for="item in visibleMedia"
            :key="item.id"
            variant="default"
            intent="neutral"
            size="none"
            class="overflow-hidden"
          >
            <UIButton
              type="button"
              intent="neutral"
              variant="ghost"
              class="media-card group block h-auto min-h-0 w-full min-w-0 rounded-none border-0 p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary-border"
              :aria-label="`Ouvrir ${item.name}`"
              @click="selectMedia(item)"
            >
              <div
                class="media-preview grid aspect-[1.65] place-items-center overflow-hidden"
                :class="`media-preview--${item.tone}`"
              >
                <div v-if="item.category === 'Image'" class="preview-art" aria-hidden="true">
                  <span></span><i></i><b></b>
                </div>
                <div
                  v-else-if="item.category === 'Vidéo'"
                  class="grid size-12 place-items-center rounded-full border border-white/60 bg-white/25 text-2xl text-white shadow-sm"
                  aria-hidden="true"
                >
                  ▶
                </div>
                <div
                  v-else
                  class="grid size-14 place-items-center rounded-xl bg-white/70 text-neutral-text shadow-sm"
                  aria-hidden="true"
                >
                  <span class="txt-h6">Aa</span>
                </div>
              </div>
              <div class="flex min-w-0 flex-col gap-3 p-4">
                <div class="flex min-w-0 items-start justify-between gap-3">
                  <div class="min-w-0">
                    <h3 class="txt-label truncate text-neutral-text">{{ item.name }}</h3>
                    <p class="txt-caption mt-1 text-neutral-text-muted">{{ item.date }}</p>
                  </div>
                  <span class="txt-caption shrink-0 text-neutral-text-muted" aria-label="Taille">{{
                    item.size
                  }}</span>
                </div>
                <div class="flex items-center justify-between gap-2">
                  <UIBadge
                    :label="item.category"
                    intent="neutral"
                    size="sm"
                    variant="subtle"
                  /><span class="txt-caption text-neutral-text-subtle group-hover:text-primary-text"
                    >Ouvrir <span aria-hidden="true">↗</span></span
                  >
                </div>
              </div>
            </UIButton>
          </UICardBase>
        </div>
        <UICardBase v-else variant="default" intent="neutral" size="md" class="p-8 text-center">
          <p class="txt-label mb-1 text-neutral-text">Aucun fichier trouvé</p>
          <p class="txt-caption text-neutral-text-muted">
            Essayez un autre terme ou choisissez un autre type.
          </p>
        </UICardBase>
      </section>
      <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
    </div>
  </main>
</template>

<style scoped>
.media-preview {
  width: 100%;
  min-height: 10rem;
  aspect-ratio: 1.65;
}

.media-preview--blue {
  background: linear-gradient(135deg, #6ea2c8, #d6e5e9 54%, #f2c99a);
}
.media-preview--peach {
  background: linear-gradient(135deg, #b95f4a, #efb78d 55%, #f5dfbd);
}
.media-preview--lilac {
  background: linear-gradient(135deg, #8b83b9, #d7cde6 55%, #f0d7cf);
}
.media-preview--mint {
  background: linear-gradient(135deg, #6f9d8b, #b9d1c2 55%, #e6debf);
}
.media-preview--gold {
  background: linear-gradient(135deg, #bc8950, #e6c590 55%, #efe5d2);
}
.media-preview--rose {
  background: linear-gradient(135deg, #9d5e75, #ddb4b4 55%, #edd8bd);
}
.preview-art {
  position: relative;
  width: 52%;
  height: 66%;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 55%);
  border-radius: 0.8rem;
  background: rgb(255 255 255 / 18%);
  box-shadow: 0 12px 30px rgb(34 45 52 / 12%);
}
.preview-art span {
  position: absolute;
  inset: 14% 12% auto;
  height: 38%;
  border-radius: 999px 999px 0 0;
  background: rgb(255 255 255 / 52%);
}
.preview-art i {
  position: absolute;
  bottom: -22%;
  left: -5%;
  width: 75%;
  height: 70%;
  transform: rotate(-24deg);
  border-radius: 50%;
  background: rgb(46 91 103 / 32%);
}
.preview-art b {
  position: absolute;
  right: 9%;
  bottom: 11%;
  width: 21%;
  height: 21%;
  border-radius: 50%;
  background: rgb(255 255 255 / 55%);
}
</style>
