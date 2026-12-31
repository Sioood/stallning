<script setup lang="ts">
import { shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UICollapsible from '~ui/app/components/Collapsible.vue'
import UILink from '~ui/app/components/Link.vue'
import UITabs from '~ui/app/components/Tabs/index.vue'
import UIToggle from '~ui/app/components/Toggle/index.vue'

const upvotePressed = shallowRef(false)
const downvotePressed = shallowRef(false)
const bookmarkPressed = shallowRef(false)
const crewOpen = shallowRef(false)
const awardsOpen = shallowRef(true)
const activeNav = shallowRef('accueil')

const movie = {
  awards: [
    "Nomination à l'Oscar de la meilleure actrice (Ellen Burstyn)",
    '37 récompenses et 68 nominations internationales',
  ],
  casting: [
    'Ellen Burstyn',
    'Jared Leto',
    'Jennifer Connelly',
    'Marlon Wayans',
    'Christopher McDonald',
    'Mark Margolis',
  ],
  classification: 'Interdit -12',
  country: 'États-Unis',
  director: 'Darren Aronofsky',
  festival: 'Cannes 2000 (hors compétition)',
  genre: 'Drame',
  imdb: '8.3',
  language: 'VFF, VO',
  metascore: '71',
  music: 'Clint Mansell',
  originalTitle: 'Requiem for a Dream',
  releaseDate: '6 octobre 2000',
  runtime: '1 h 42 min',
  synopsis:
    "À Coney Island, Sara Goldfarb, veuve recluse accro à la télévision, rêve de participer à son émission favorite. Son fils Harry, sa petite amie Marion et leur ami Tyrone vivent dans l'euphorie de l'héroïne jusqu'à ce que leurs addictions les entraînent dans une spirale d'illusions, de désespoir et d'autodestruction.",
  title: 'Requiem for a Dream',
  writers: 'Hubert Selby Jr., Darren Aronofsky',
  year: '2000',
}

const navTabs = [
  { icon: 'tabler:home', label: 'Accueil', value: 'accueil' },
  { icon: 'tabler:search', label: 'Parcourir', value: 'parcourir' },
  { icon: 'tabler:flame', label: 'Top', value: 'top' },
  { icon: 'tabler:heart', label: 'Favoris', value: 'favoris' },
  { icon: 'tabler:history', label: 'Histoire', value: 'histoire' },
  { icon: 'tabler:settings', label: 'Paramètres', value: 'paramètres' },
  { icon: 'tabler:help', label: 'Aide', value: 'aide' },
  { icon: 'tabler:mail', label: 'Contact', value: 'contact' },
  { icon: 'tabler:shield', label: 'Politique', value: 'politique' },
  { icon: 'tabler:file-check', label: 'Conditions', value: 'conditions' },
  { icon: 'tabler:file-text', label: 'Mentions', value: 'mentions' },
] as const

const heroMeta = [
  movie.genre,
  movie.runtime,
  movie.classification,
  movie.year,
  movie.country,
] as const

const scoreCards = [
  { label: 'IMDb', tone: 'accent' as const, value: `${movie.imdb}/10` },
  { label: 'Metascore', tone: 'default' as const, value: movie.metascore },
  { label: 'Durée', tone: 'default' as const, value: movie.runtime },
  { label: 'Année', tone: 'default' as const, value: movie.year },
  { label: 'Classification', tone: 'default' as const, value: movie.classification },
  { label: 'Pays', tone: 'default' as const, value: movie.country },
] as const

const facts = [
  { label: 'Titre original', value: movie.originalTitle },
  { label: 'Réalisateur', value: movie.director },
  { label: 'Scénario', value: movie.writers },
  { label: 'Musique', value: movie.music },
  { label: 'Langue', value: movie.language },
  { label: 'Festival', value: movie.festival },
  { label: 'Sortie', value: movie.releaseDate },
] as const

const scoreValueClass = {
  accent: 'text-accent-text',
  default: 'text-neutral-text',
} as const

const prevMovie = 'American Beauty (1999)'
const nextMovie = 'Memento (2000)'

const statusMessage = shallowRef('')

function goToMovie(direction: 'previous' | 'next', title: string) {
  statusMessage.value = `Navigation ${direction === 'previous' ? 'précédente' : 'suivante'} : ${title} (démo).`
}

function playTrailer() {
  statusMessage.value = 'Bande-annonce indisponible dans cette démo hors-ligne.'
}

function openExternal(source: string) {
  statusMessage.value = `Fiche ${source} indisponible dans cette démo hors-ligne.`
}

function shareMovie() {
  statusMessage.value = 'Partage de démonstration : lien du film prêt.'
  void navigator.clipboard?.writeText(window.location.href).catch(() => undefined)
}

const collapsibleTriggerUi = {
  trigger: 'border-0 px-4 py-3',
}
</script>

<template>
  <div class="flex min-h-screen bg-neutral-bg text-neutral-text">
    <aside
      class="hidden w-60 shrink-0 flex-col border-r border-neutral-border-subtle bg-neutral-surface-subtle md:sticky md:top-0 md:flex md:h-screen md:self-start"
    >
      <div class="border-b border-neutral-border-subtle px-5 py-5">
        <UILink
          to="#media-detail-title"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'flex w-full flex-col items-start gap-0 text-neutral-text no-underline hover:no-underline',
          }"
        >
          <span class="txt-h6 block font-mono font-bold tracking-wider text-neutral-text">
            Ställning TV
          </span>
          <span class="txt-caption mt-1 block text-neutral-text-subtle">Catalogue cinéma</span>
        </UILink>
      </div>

      <nav class="flex-1 overflow-y-auto px-2 py-3" aria-label="Navigation du catalogue">
        <UITabs
          v-model="activeNav"
          orientation="vertical"
          variant="pill-subtle"
          intent="neutral"
          size="sm"
          :options="[...navTabs]"
          :ui="{
            root: 'w-full',
            list: 'w-full flex-col border-none bg-transparent p-0',
            trigger: 'w-full justify-start gap-2',
            content: 'hidden',
          }"
        >
          <template v-for="tab in navTabs" :key="tab.value" #[`content-${tab.value}`]>
            <span class="sr-only">{{ tab.label }}</span>
          </template>
        </UITabs>
      </nav>

      <div class="border-t border-neutral-border-subtle px-5 py-4">
        <UIBadge label="Service en ligne" intent="success" size="sm" variant="subtle" />
        <p class="txt-caption mt-1 text-neutral-text-muted">v1.0.0</p>
      </div>
    </aside>

    <main class="min-w-0 flex-1" aria-labelledby="media-detail-title">
      <p role="status" class="sr-only">{{ statusMessage }}</p>

      <nav
        class="border-b border-neutral-border-subtle px-4 py-2 md:hidden"
        aria-label="Navigation du catalogue (mobile)"
      >
        <UITabs
          v-model="activeNav"
          variant="pill-subtle"
          intent="neutral"
          size="sm"
          :options="[...navTabs]"
          :ui="{
            root: 'w-full',
            list: 'w-full justify-start overflow-x-auto',
            trigger: 'shrink-0 gap-2',
            content: 'hidden',
          }"
        >
          <template v-for="tab in navTabs" :key="tab.value" #[`content-${tab.value}`]>
            <span class="sr-only">{{ tab.label }}</span>
          </template>
        </UITabs>
      </nav>

      <div class="border-b border-neutral-border-subtle px-6 py-3 md:px-10 lg:px-14">
        <div class="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <UIButton
            variant="ghost"
            intent="neutral"
            size="sm"
            class="min-w-0 flex-1 justify-start gap-2"
            :aria-label="`Film précédent : ${prevMovie}`"
            @click="goToMovie('previous', prevMovie)"
          >
            <Icon name="tabler:arrow-left" class="size-4 shrink-0" aria-hidden="true" />
            <span class="truncate text-neutral-text-subtle">{{ prevMovie }}</span>
          </UIButton>
          <UIButton
            variant="ghost"
            intent="neutral"
            size="sm"
            class="min-w-0 flex-1 justify-end gap-2"
            :aria-label="`Film suivant : ${nextMovie}`"
            @click="goToMovie('next', nextMovie)"
          >
            <span class="truncate text-neutral-text-subtle">{{ nextMovie }}</span>
            <Icon name="tabler:arrow-right" class="size-4 shrink-0" aria-hidden="true" />
          </UIButton>
        </div>
      </div>

      <div
        class="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8 md:gap-8 md:px-10 md:py-10 lg:px-14"
      >
        <UICardBase variant="subtle" intent="neutral" size="lg" class="w-full">
          <div class="flex flex-col gap-8 md:flex-row md:items-start md:gap-8">
            <div class="mx-auto w-44 shrink-0 sm:w-52 md:mx-0 md:w-48">
              <div
                role="img"
                :aria-label="`Affiche de ${movie.title}`"
                class="flex aspect-2/3 w-full flex-col items-center justify-center gap-3 rounded-xs border border-neutral-border-subtle bg-neutral-surface-subtle p-4 text-center"
              >
                <Icon
                  name="tabler:movie"
                  class="size-10 text-neutral-text-subtle"
                  aria-hidden="true"
                />
                <p class="txt-label text-neutral-text">{{ movie.title }}</p>
                <p class="txt-caption text-neutral-text-subtle">
                  {{ movie.year }} · {{ movie.director }}
                </p>
              </div>
            </div>

            <div class="flex min-w-0 flex-1 flex-col gap-5">
              <div class="flex flex-col gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <UIBadge :label="movie.genre" intent="accent" size="sm" />
                  <span class="txt-caption text-neutral-text-muted">{{ movie.festival }}</span>
                </div>
                <h1 id="media-detail-title" class="txt-h2 text-balance text-neutral-text">
                  {{ movie.title }}
                  <span class="font-normal text-neutral-text-subtle">({{ movie.year }})</span>
                </h1>
                <p class="txt-caption text-neutral-text-subtle">
                  {{ heroMeta.join(' · ') }}
                </p>
              </div>

              <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <UICardBase
                  v-for="score in scoreCards"
                  :key="score.label"
                  variant="default"
                  intent="neutral"
                  size="sm"
                  :ui="{ body: 'flex flex-col gap-1' }"
                >
                  <span class="txt-caption text-neutral-text-muted">{{ score.label }}</span>
                  <span class="txt-label tabular-nums" :class="scoreValueClass[score.tone]">
                    {{ score.value }}
                  </span>
                </UICardBase>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <UIButton
                  intent="accent"
                  size="md"
                  leading-icon="tabler:player-play"
                  @click="playTrailer"
                >
                  Voir la bande-annonce
                </UIButton>
                <UIToggle
                  v-model:pressed="bookmarkPressed"
                  variant="subtle"
                  intent="neutral"
                  size="md"
                  aria-label="Marque-page"
                >
                  <template #on>
                    <Icon
                      name="tabler:bookmark-filled"
                      class="size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span class="leading-none">Enregistré</span>
                  </template>
                  <template #off>
                    <Icon name="tabler:bookmark" class="size-4 shrink-0" aria-hidden="true" />
                    <span class="leading-none">Marque-page</span>
                  </template>
                </UIToggle>
                <UIToggle
                  v-model:pressed="upvotePressed"
                  size="md"
                  variant="subtle"
                  intent="neutral"
                  aria-label="J'aime"
                >
                  <template #on>
                    <Icon
                      name="tabler:thumb-up-filled"
                      class="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  </template>
                  <template #off>
                    <Icon name="tabler:thumb-up" class="size-4 shrink-0" aria-hidden="true" />
                  </template>
                </UIToggle>
                <UIToggle
                  v-model:pressed="downvotePressed"
                  size="md"
                  variant="subtle"
                  intent="neutral"
                  aria-label="Je n'aime pas"
                >
                  <template #on>
                    <Icon
                      name="tabler:thumb-down-filled"
                      class="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  </template>
                  <template #off>
                    <Icon name="tabler:thumb-down" class="size-4 shrink-0" aria-hidden="true" />
                  </template>
                </UIToggle>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <UIButton
                  variant="subtle"
                  size="sm"
                  intent="accent"
                  leading-icon="tabler:external-link"
                  text="IMDb"
                  @click="openExternal('IMDb')"
                />
                <UIButton
                  variant="subtle"
                  size="sm"
                  intent="info"
                  leading-icon="tabler:external-link"
                  text="TMDB"
                  @click="openExternal('TMDB')"
                />
                <UIButton
                  variant="subtle"
                  size="sm"
                  intent="neutral"
                  leading-icon="tabler:share"
                  text="Partager"
                  @click="shareMovie"
                />
              </div>
            </div>
          </div>
        </UICardBase>

        <div class="grid items-stretch gap-4 md:grid-cols-2">
          <UICardBase
            variant="subtle"
            intent="neutral"
            size="lg"
            :ui="{ root: 'h-full', body: 'flex h-full flex-col gap-3' }"
          >
            <h2 class="txt-label text-neutral-text-muted">Synopsis</h2>
            <p class="txt-base flex-1 leading-relaxed text-neutral-text">
              {{ movie.synopsis }}
            </p>
          </UICardBase>

          <UICardBase
            variant="subtle"
            intent="neutral"
            size="lg"
            :ui="{ root: 'h-full', body: 'flex h-full flex-col gap-3' }"
          >
            <h2 class="txt-label text-neutral-text-muted">Distribution</h2>
            <ul class="flex flex-1 flex-wrap content-start gap-2" aria-label="Distribution">
              <li v-for="actor in movie.casting" :key="actor">
                <UIBadge :label="actor" intent="neutral" size="sm" />
              </li>
            </ul>
          </UICardBase>
        </div>

        <UICardBase
          variant="subtle"
          intent="neutral"
          size="lg"
          :ui="{ body: 'flex flex-col gap-4' }"
        >
          <h2 class="txt-label text-neutral-text-muted">Fiche technique</h2>
          <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <UICardBase
              v-for="fact in facts"
              :key="fact.label"
              variant="default"
              intent="neutral"
              size="sm"
              :ui="{ body: 'flex flex-col gap-1' }"
            >
              <span class="txt-caption text-neutral-text-muted">{{ fact.label }}</span>
              <span class="txt-caption text-neutral-text">{{ fact.value }}</span>
            </UICardBase>
          </div>
        </UICardBase>

        <UICardBase
          variant="subtle"
          intent="neutral"
          size="lg"
          :ui="{ body: 'divide-y divide-neutral-border-subtle overflow-hidden p-0' }"
        >
          <UICollapsible v-model="crewOpen" :ui="collapsibleTriggerUi">
            <template #title>
              <span class="txt-label text-neutral-text">Équipe artistique</span>
            </template>
            <ul class="txt-base space-y-2 px-4 pb-4 text-neutral-text-subtle">
              <li><span class="text-neutral-text">Réalisation —</span> {{ movie.director }}</li>
              <li><span class="text-neutral-text">Scénario —</span> {{ movie.writers }}</li>
              <li><span class="text-neutral-text">Musique —</span> {{ movie.music }}</li>
            </ul>
          </UICollapsible>

          <UICollapsible v-model="awardsOpen" :ui="collapsibleTriggerUi">
            <template #title>
              <span class="flex items-center gap-2">
                <span class="txt-label text-neutral-text">Distinctions</span>
                <UIBadge :label="String(movie.awards.length)" intent="neutral" size="sm" />
              </span>
            </template>
            <ul class="txt-base list-disc space-y-1.5 px-4 pb-4 pl-8 text-neutral-text">
              <li v-for="award in movie.awards" :key="award">{{ award }}</li>
            </ul>
          </UICollapsible>
        </UICardBase>
      </div>
    </main>
  </div>
</template>
