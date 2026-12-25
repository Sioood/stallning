<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSearchInput from '~ui/app/components/Form/SearchInput.vue'

type NotificationKind = 'alert' | 'activity' | 'system'
type Filter = 'all' | 'unread'
interface NotificationItem {
  body: string
  id: string
  kind: NotificationKind
  read: boolean
  time: string
  title: string
}

const items = shallowRef<NotificationItem[]>([
  {
    body: 'checkout-api dépasse le seuil de 2 % depuis 8 minutes.',
    id: 'n-1',
    kind: 'alert',
    read: false,
    time: 'Il y a 4 min',
    title: 'Taux d’erreur élevé',
  },
  {
    body: 'catalog-worker · version 2.8.1 déployée en production.',
    id: 'n-2',
    kind: 'activity',
    read: false,
    time: 'Il y a 28 min',
    title: 'Déploiement terminé',
  },
  {
    body: 'Votre rapport de fiabilité du 17 au 23 juin est disponible.',
    id: 'n-3',
    kind: 'system',
    read: true,
    time: 'Hier, 16:42',
    title: 'Rapport hebdomadaire prêt',
  },
  {
    body: 'La latence p95 de identity-edge a atteint 420 ms.',
    id: 'n-4',
    kind: 'alert',
    read: true,
    time: 'Hier, 14:08',
    title: 'Latence en hausse',
  },
  {
    body: 'Camille a créé une clé pour l’intégration staging.',
    id: 'n-5',
    kind: 'activity',
    read: true,
    time: '20 juin, 10:15',
    title: 'Nouvelle clé API créée',
  },
])
const query = shallowRef('')
const filter = shallowRef<Filter>('all')
const category = shallowRef<NotificationKind | 'all'>('all')
const announcement = shallowRef('')
const unreadCount = computed(() => items.value.filter((item) => !item.read).length)
const visibleItems = computed(() => {
  const normalized = query.value.trim().toLocaleLowerCase('fr-FR')
  return items.value.filter((item) => {
    const matchesQuery =
      !normalized || `${item.title} ${item.body}`.toLocaleLowerCase('fr-FR').includes(normalized)
    return (
      matchesQuery &&
      (filter.value === 'all' || !item.read) &&
      (category.value === 'all' || item.kind === category.value)
    )
  })
})
const kinds = [
  { label: 'Toutes', value: 'all' },
  { label: 'Alertes', value: 'alert' },
  { label: 'Activité', value: 'activity' },
  { label: 'Système', value: 'system' },
] as const
function markRead(id: string) {
  items.value = items.value.map((item) => (item.id === id ? { ...item, read: true } : item))
  announcement.value = 'Notification marquée comme lue.'
}
function markAllRead() {
  items.value = items.value.map((item) => ({ ...item, read: true }))
  announcement.value = 'Toutes les notifications sont marquées comme lues.'
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="notifications-title">
    <div
      class="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-8"
    >
      <aside class="hidden lg:block">
        <div class="sticky top-6 flex flex-col gap-8">
          <a
            href="#notifications-title"
            class="flex items-center gap-3 text-neutral-text no-underline"
          >
            <span
              class="grid size-10 place-items-center rounded-lg bg-primary-fill-subtle font-semibold text-primary-text"
              aria-hidden="true"
              >NS</span
            >
            <span
              ><span class="txt-label block">Northstar Studio</span
              ><span class="txt-caption block text-neutral-text-muted"
                >Espace de travail</span
              ></span
            >
          </a>
          <nav aria-label="Navigation principale" class="flex flex-col gap-1">
            <a
              href="#notifications-title"
              class="rounded-sm px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle"
              >Vue d’ensemble</a
            >
            <a
              href="#notifications-title"
              aria-current="page"
              class="rounded-sm bg-primary-surface-subtle px-3 py-2 txt-caption font-medium text-primary-text no-underline"
              >Notifications
              <span
                class="ml-1 rounded-full bg-primary-fill-subtle px-1.5 py-0.5 txt-mono-caption"
                >{{ unreadCount }}</span
              ></a
            >
            <a
              href="#notifications-list"
              class="rounded-sm px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle"
              >Activité</a
            >
          </nav>
          <UICardBase intent="neutral" variant="subtle" size="sm"
            ><p class="txt-caption text-neutral-text-subtle">Vous êtes à jour</p>
            <p class="mt-1 txt-label text-neutral-text">
              {{ unreadCount }} non lue{{ unreadCount === 1 ? '' : 's' }}
            </p></UICardBase
          >
        </div>
      </aside>
      <section class="min-w-0">
        <header class="flex flex-wrap items-end justify-between gap-4">
          <div class="min-w-0">
            <p class="txt-overline mb-1 text-neutral-text-muted">ESPACE DE TRAVAIL · NORTHSTAR</p>
            <h1 id="notifications-title" class="txt-h4 text-neutral-text">Notifications</h1>
            <p class="mt-1 txt-caption text-neutral-text-subtle">
              Restez informé des événements importants de votre espace.
            </p>
          </div>
          <UIButton
            type="button"
            intent="neutral"
            variant="subtle"
            size="sm"
            :disabled="unreadCount === 0"
            @click="markAllRead"
            >Tout marquer comme lu</UIButton
          >
        </header>
        <div class="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_250px]">
          <div class="min-w-0">
            <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div
                class="flex gap-1 rounded-sm bg-neutral-surface-subtle p-1"
                role="group"
                aria-label="Filtrer les notifications par lecture"
              >
                <UIButton
                  type="button"
                  size="sm"
                  intent="neutral"
                  :variant="filter === 'all' ? 'solid' : 'subtle'"
                  :aria-pressed="filter === 'all'"
                  @click="filter = 'all'"
                >
                  Toutes <span class="ml-1">{{ items.length }}</span>
                </UIButton>
                <UIButton
                  type="button"
                  size="sm"
                  intent="neutral"
                  :variant="filter === 'unread' ? 'solid' : 'subtle'"
                  :class="
                    filter === 'unread'
                      ? 'bg-neutral-surface text-neutral-text shadow-sm'
                      : 'text-neutral-text-subtle'
                  "
                  :aria-pressed="filter === 'unread'"
                  @click="filter = 'unread'"
                >
                  Non lues <span class="ml-1">{{ unreadCount }}</span>
                </UIButton>
              </div>
              <UIFormSearchInput
                id="notification-search"
                v-model="query"
                :debounce="0"
                label="Rechercher une notification"
                placeholder="Rechercher…"
                class="w-full sm:w-56"
              />
            </div>
            <UICardBase
              id="notifications-list"
              intent="neutral"
              variant="default"
              size="sm"
              class="overflow-hidden"
              :ui="{ body: 'p-0' }"
            >
              <ul v-if="visibleItems.length" class="divide-y divide-neutral-border">
                <li
                  v-for="item in visibleItems"
                  :key="item.id"
                  class="flex gap-3 p-4 sm:gap-4 sm:p-5"
                  :class="item.read ? '' : 'bg-primary-surface-subtle/40'"
                >
                  <span
                    class="mt-1 grid size-9 shrink-0 place-items-center rounded-full"
                    :class="
                      item.kind === 'alert'
                        ? 'bg-error-surface-subtle text-error-text'
                        : item.kind === 'activity'
                          ? 'bg-primary-surface-subtle text-primary-text'
                          : 'bg-neutral-surface-subtle text-neutral-text-subtle'
                    "
                    aria-hidden="true"
                    >{{ item.kind === 'alert' ? '!' : item.kind === 'activity' ? '↗' : 'i' }}</span
                  >
                  <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <h2 class="txt-label text-neutral-text">{{ item.title }}</h2>
                      <UIBadge
                        v-if="!item.read"
                        intent="primary"
                        label="Nouveau"
                        size="sm"
                        variant="subtle"
                      />
                    </div>
                    <p class="mt-1 txt-caption text-neutral-text-subtle">{{ item.body }}</p>
                    <p class="mt-2 txt-mono-caption text-neutral-text-muted">{{ item.time }}</p>
                  </div>
                  <UIButton
                    v-if="!item.read"
                    type="button"
                    intent="primary"
                    variant="subtle"
                    size="sm"
                    class="shrink-0 self-center"
                    :aria-label="`Marquer « ${item.title} » comme lue`"
                    @click="markRead(item.id)"
                  >
                    Marquer lue
                  </UIButton>
                  <span
                    v-else
                    class="mt-2 size-2 shrink-0 rounded-full bg-neutral-border"
                    aria-label="Lue"
                  ></span>
                </li>
              </ul>
              <div v-else class="px-5 py-12 text-center">
                <p class="txt-label text-neutral-text">Aucun résultat</p>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Essayez un autre filtre ou une autre recherche.
                </p>
              </div>
            </UICardBase>
          </div>
          <aside class="flex flex-col gap-4">
            <UICardBase intent="neutral" variant="default" size="sm"
              ><h2 class="txt-label text-neutral-text">Catégories</h2>
              <div class="mt-3 flex flex-wrap gap-2 xl:flex-col">
                <UIButton
                  v-for="kind in kinds"
                  :key="kind.value"
                  type="button"
                  size="sm"
                  class="flex w-full items-center justify-between"
                  :intent="category === kind.value ? 'primary' : 'neutral'"
                  :variant="category === kind.value ? 'outline' : 'subtle'"
                  :class="
                    category === kind.value
                      ? 'border-primary-border bg-primary-surface-subtle text-primary-text'
                      : 'border-neutral-border text-neutral-text-subtle hover:bg-neutral-surface-subtle'
                  "
                  :aria-pressed="category === kind.value"
                  @click="category = kind.value"
                >
                  {{ kind.label
                  }}<span v-if="kind.value === 'alert'" class="txt-mono-caption">2</span>
                </UIButton>
              </div></UICardBase
            >
            <UICardBase intent="neutral" variant="subtle" size="sm"
              ><h2 class="txt-label text-neutral-text">Préférences</h2>
              <p class="mt-2 txt-caption text-neutral-text-subtle">
                Recevez les alertes urgentes immédiatement et le résumé d’activité chaque semaine.
              </p>
              <a
                href="#notifications-title"
                class="mt-3 inline-block txt-caption font-medium text-primary-text"
                >Gérer les préférences <span aria-hidden="true">→</span></a
              ></UICardBase
            >
          </aside>
        </div>
        <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
      </section>
    </div>
  </main>
</template>
