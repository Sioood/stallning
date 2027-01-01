<script setup lang="ts">
import { useTour } from '@ark-ui/vue/tour'
import { computed, shallowRef } from 'vue'

import UIAccordion from '~ui/app/components/Accordion/index.vue'
import UIAccordionItem from '~ui/app/components/Accordion/Item.vue'
import UIAccordionItemContent from '~ui/app/components/Accordion/ItemContent.vue'
import UIAccordionItemTrigger from '~ui/app/components/Accordion/ItemTrigger.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIChip from '~ui/app/components/Chip.vue'
import UIDrawer from '~ui/app/components/Drawer/index.vue'
import UIFormCheckbox from '~ui/app/components/Form/Checkbox.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UILink from '~ui/app/components/Link.vue'
import UIProgress from '~ui/app/components/Progress/index.vue'
import UISwitch from '~ui/app/components/Switch.vue'
import UITour from '~ui/app/components/Tour/index.vue'

interface Notice {
  id: string
  title: string
  detail: string
  unread: boolean
}
interface ChecklistItem {
  id: string
  label: string
  done: boolean
}

const notices = shallowRef<Notice[]>([
  {
    detail: 'Le brief de lancement est prêt pour vos retours.',
    id: 'review',
    title: 'Relecture prête',
    unread: true,
  },
  {
    detail: 'Mina a accepté votre invitation à l’espace de travail.',
    id: 'invite',
    title: 'Nouveau coéquipier',
    unread: true,
  },
  {
    detail: 'Les fichiers de votre projet sont à jour.',
    id: 'sync',
    title: 'Fichiers synchronisés',
    unread: false,
  },
])
const unreadCount = computed(() => notices.value.filter((notice) => notice.unread).length)
const checklist = shallowRef<ChecklistItem[]>([
  { done: true, id: 'profile', label: 'Ajouter vos informations de profil' },
  { done: false, id: 'invite', label: 'Inviter un coéquipier' },
  { done: false, id: 'project', label: 'Créer votre premier projet' },
])
const tags = shallowRef(['Recherche', 'Lancement', 'Design'])
const tagDraft = shallowRef('')
const settingsOpen = shallowRef(false)
const compactMode = shallowRef(false)
const emailUpdates = shallowRef(true)
const announcement = shallowRef('')
const completedCount = computed(() => checklist.value.filter((item) => item.done).length)
const progress = computed(() => Math.round((completedCount.value / checklist.value.length) * 100))
const progressTranslations = { value: () => 'Progression de l’intégration' }
const productTour = useTour({
  steps: [
    {
      actions: [
        { action: 'next', label: 'Étape suivante' },
        { action: 'dismiss', label: 'Passer la visite' },
      ],
      description:
        'Utilisez la navigation pour passer entre l’aide, les fichiers et les mises à jour.',
      id: 'workspace',
      title: 'Votre espace en un coup d’œil',
      type: 'dialog',
    },
    {
      actions: [
        { action: 'prev', label: 'Étape précédente' },
        { action: 'next', label: 'Étape suivante' },
        { action: 'dismiss', label: 'Passer la visite' },
      ],
      description:
        'Invitez des collaborateurs et gardez les mises à jour importantes à portée de main.',
      id: 'team',
      title: 'Gardez votre équipe synchronisée',
      type: 'dialog',
    },
    {
      actions: [
        { action: 'prev', label: 'Étape précédente' },
        { action: 'dismiss', label: 'Terminer la visite' },
      ],
      description:
        'Vos projets, vos collaborateurs et vos préférences sont réunis au même endroit.',
      id: 'ready',
      title: 'Vous êtes prêt',
      type: 'dialog',
    },
  ],
  translations: {
    close: 'Fermer la visite',
    nextStep: 'Étape suivante',
    prevStep: 'Étape précédente',
    progressText: ({ current, total }) => `${current + 1} sur ${total}`,
    skip: 'Passer la visite',
  },
})

function markRead(id: string) {
  notices.value = notices.value.map((notice) =>
    notice.id === id ? { ...notice, unread: false } : notice,
  )
  announcement.value = 'Notification marquée comme lue.'
}
function toggleChecklist(item: ChecklistItem) {
  checklist.value = checklist.value.map((entry) =>
    entry.id === item.id ? { ...entry, done: !entry.done } : entry,
  )
}
function addTag() {
  const value = tagDraft.value.trim()
  if (!value || tags.value.some((tag) => tag.toLocaleLowerCase() === value.toLocaleLowerCase())) {
    return
  }
  tags.value = [...tags.value, value]
  tagDraft.value = ''
  announcement.value = `Étiquette ${value} ajoutée.`
}
function removeTag(tag: string) {
  tags.value = tags.value.filter((item) => item !== tag)
  announcement.value = `Étiquette ${tag} supprimée.`
}
function startTour() {
  productTour.value.start()
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="page-title">
    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <header class="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="txt-overline mb-2 text-neutral-text-muted">
            NORTHSTAR STUDIO · GALERIE DE COMPOSANTS
          </p>
          <h1 id="page-title" class="txt-h3">Navigation et retours</h1>
          <p class="mt-2 max-w-2xl txt-caption text-neutral-text-subtle">
            Des petits détails qui aident une équipe à s’orienter, rester informée et avancer.
          </p>
        </div>
        <UIButton type="button" intent="primary" size="md" @click="startTour">
          Démarrer la visite guidée
        </UIButton>
      </header>

      <UICardBase
        intent="neutral"
        variant="subtle"
        size="sm"
        class="mb-6"
        :ui="{ body: 'flex gap-2 overflow-x-auto p-2' }"
      >
        <nav aria-label="Navigation de l’espace de travail" class="flex gap-2">
          <UILink
            to="#faq"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'shrink-0 rounded-md px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:no-underline',
            }"
            >Aide</UILink
          >
          <UILink
            to="#documents"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'shrink-0 rounded-md px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:no-underline',
            }"
            >Documents</UILink
          >
          <UILink
            to="#updates"
            intent="neutral"
            variant="ghost"
            :ui="{
              root: 'flex shrink-0 items-center rounded-md px-3 py-2 txt-caption text-neutral-text-subtle no-underline hover:bg-neutral-surface-subtle hover:no-underline',
            }"
          >
            Mises à jour
            <UIBadge
              :label="String(unreadCount)"
              intent="primary"
              size="sm"
              variant="subtle"
              :ui="{ root: 'ml-1 min-h-0 gap-0 px-1.5 py-0.5' }"
            />
            <span class="sr-only"> non lues</span>
          </UILink>
        </nav>
        <UIButton
          type="button"
          intent="neutral"
          variant="subtle"
          size="sm"
          class="ml-auto shrink-0"
          @click="settingsOpen = true"
          >Paramètres rapides</UIButton
        >
        <UIDrawer
          v-model:open="settingsOpen"
          title="Paramètres rapides"
          description="Les préférences de l’espace de travail s’appliquent immédiatement."
          swipe-direction="end"
          size="md"
          hide-trigger
          :show-close-trigger="false"
        >
          <div class="mt-6 divide-y divide-neutral-border">
            <div class="flex min-h-16 flex-col justify-center gap-1 py-3">
              <UISwitch
                v-model="compactMode"
                label="Mise en page compacte"
                intent="primary"
                :ui="{
                  label: 'text-neutral-text',
                  root: 'w-full flex-row-reverse justify-between',
                }"
              />
              <p class="m-0 txt-caption text-neutral-text-subtle">
                Espacement plus serré dans les listes
              </p>
            </div>
            <div class="flex min-h-16 flex-col justify-center gap-1 py-3">
              <UISwitch
                v-model="emailUpdates"
                label="Mises à jour par e-mail"
                intent="primary"
                :ui="{
                  label: 'text-neutral-text',
                  root: 'w-full flex-row-reverse justify-between',
                }"
              />
              <p class="m-0 txt-caption text-neutral-text-subtle">
                Un résumé hebdomadaire de l’espace de travail
              </p>
            </div>
          </div>
          <template #footer>
            <div class="flex w-full items-center justify-between gap-3">
              <p class="txt-caption text-neutral-text-subtle">
                Les modifications s’appliquent immédiatement à cet aperçu.
              </p>
              <UIButton
                type="button"
                intent="neutral"
                variant="subtle"
                size="sm"
                @click="settingsOpen = false"
                >Fermer les paramètres</UIButton
              >
            </div>
          </template>
        </UIDrawer>
      </UICardBase>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <UICardBase id="faq" intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4 flex items-start justify-between gap-3">
            <div>
              <p class="txt-overline text-neutral-text-muted">CENTRE D’AIDE</p>
              <h2 class="mt-1 txt-h5">Questions fréquentes</h2>
            </div>
            <span
              aria-hidden="true"
              class="grid size-9 place-items-center rounded-full bg-primary-surface-subtle text-primary-text"
            >
              <Icon name="tabler:help" class="size-4" />
            </span>
          </div>
          <UIAccordion :multiple="true" :collapsible="true" :default-value="['sharing']">
            <UIAccordionItem value="sharing">
              <UIAccordionItemTrigger class="w-full text-left txt-label"
                >Comment partager un projet ?</UIAccordionItemTrigger
              >
              <UIAccordionItemContent
                ><p class="pt-2 txt-caption text-neutral-text-subtle">
                  Ouvrez l’accès au projet, ajoutez un coéquipier par e-mail, puis choisissez son
                  rôle.
                </p></UIAccordionItemContent
              >
            </UIAccordionItem>
            <UIAccordionItem value="billing">
              <UIAccordionItemTrigger class="w-full text-left txt-label"
                >Puis-je changer d’offre plus tard ?</UIAccordionItemTrigger
              >
              <UIAccordionItemContent
                ><p class="pt-2 txt-caption text-neutral-text-subtle">
                  Oui. Les administrateurs de l’espace de travail peuvent modifier l’offre dans les
                  paramètres de facturation à tout moment.
                </p></UIAccordionItemContent
              >
            </UIAccordionItem>
          </UIAccordion>
        </UICardBase>

        <UICardBase id="documents" intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4 flex items-start justify-between gap-3">
            <div>
              <p class="txt-overline text-neutral-text-muted">FICHIER RÉCENT</p>
              <h2 class="mt-1 txt-h5">Launch brief.pdf</h2>
            </div>
            <UIBadge intent="primary" label="Partagé" size="sm" variant="subtle" />
          </div>
          <p class="txt-caption text-neutral-text-subtle">
            Mis à jour aujourd’hui par Mina Chen · 2,4 Mo
          </p>
          <div class="mt-5 grid grid-cols-2 gap-2">
            <UIButton
              type="button"
              intent="primary"
              size="sm"
              @click="announcement = 'Le brief de lancement est ouvert.'"
              >Ouvrir le fichier</UIButton
            >
            <UIButton
              type="button"
              intent="neutral"
              variant="subtle"
              size="sm"
              @click="announcement = 'Lien de partage copié.'"
              >Copier le lien</UIButton
            >
            <UIButton
              type="button"
              intent="neutral"
              variant="subtle"
              size="sm"
              @click="announcement = 'Téléchargement démarré.'"
              >Télécharger</UIButton
            >
            <UIButton
              type="button"
              intent="neutral"
              variant="subtle"
              size="sm"
              @click="announcement = 'Plus d’actions sur le document.'"
              >Plus d’actions</UIButton
            >
          </div>
        </UICardBase>

        <UICardBase id="updates" intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <p class="txt-overline text-neutral-text-muted">BOÎTE DE RÉCEPTION</p>
              <h2 class="mt-1 txt-h5">Notifications</h2>
            </div>
            <UIBadge
              intent="accent"
              :label="`${unreadCount} nouvelles`"
              size="sm"
              variant="subtle"
            />
          </div>
          <ul class="divide-y divide-neutral-border">
            <li v-for="notice in notices" :key="notice.id" class="flex items-start gap-3 py-3">
              <span
                class="mt-1 size-2 shrink-0 rounded-full"
                :class="notice.unread ? 'bg-primary-fill' : 'bg-neutral-border'"
                aria-hidden="true"
              ></span>
              <div class="min-w-0 flex-1">
                <p class="txt-label">
                  <span v-if="notice.unread" class="sr-only">Non lue : </span>{{ notice.title }}
                </p>
                <p class="mt-1 txt-caption text-neutral-text-subtle">{{ notice.detail }}</p>
              </div>
              <UIButton
                v-if="notice.unread"
                type="button"
                size="sm"
                variant="ghost"
                intent="primary"
                class="shrink-0"
                :aria-label="`Marquer ${notice.title} comme lue`"
                @click="markRead(notice.id)"
                >Lire</UIButton
              >
            </li>
          </ul>
          <p class="mt-2 txt-mono-caption text-neutral-text-muted">{{ unreadCount }} non lues</p>
        </UICardBase>

        <UICardBase intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <p class="txt-overline text-neutral-text-muted">DÉMARRAGE</p>
              <h2 class="mt-1 txt-h5">Vos premiers pas</h2>
            </div>
            <span class="txt-mono-caption text-neutral-text-muted"
              >{{ completedCount }}/{{ checklist.length }}</span
            >
          </div>
          <UIProgress
            :model-value="progress"
            :translations="progressTranslations"
            intent="primary"
            size="sm"
            :ui="{ root: 'mb-4 grid-cols-1', valueText: 'sr-only' }"
          />
          <ul class="space-y-2">
            <li v-for="item in checklist" :key="item.id">
              <UIFormCheckbox
                :model-value="item.done"
                :label="item.label"
                size="sm"
                :ui="{
                  label: item.done ? 'line-through text-neutral-text-muted' : 'text-neutral-text',
                  root: 'flex min-h-11 w-full gap-3 rounded-md px-2 hover:bg-neutral-surface-subtle',
                }"
                @update:model-value="toggleChecklist(item)"
              />
            </li>
          </ul>
        </UICardBase>

        <UICardBase intent="neutral" variant="default" size="md" class="min-w-0">
          <div class="mb-4">
            <p class="txt-overline text-neutral-text-muted">ÉTIQUETTES DU PROJET</p>
            <h2 class="mt-1 txt-h5">Modifier les étiquettes</h2>
          </div>
          <p v-if="tags.length === 0" class="mb-4 txt-caption text-neutral-text-subtle">
            Aucune étiquette
          </p>
          <ul v-else aria-label="Étiquettes actuelles" class="mb-4 flex flex-wrap gap-2">
            <li v-for="tag in tags" :key="tag">
              <UIChip
                :label="tag"
                intent="neutral"
                size="sm"
                action-icon="tabler:x"
                :on-click="() => removeTag(tag)"
                :ui="{ root: 'shrink-0' }"
              />
            </li>
          </ul>
          <form class="flex gap-2" @submit.prevent="addTag">
            <UIFormInput
              id="new-tag"
              v-model="tagDraft"
              label="Nouvelle étiquette"
              aria-label="Nouvelle étiquette"
              placeholder="Ajouter une étiquette"
              :ui="{ label: 'sr-only', root: 'min-w-0 flex-1' }"
            />
            <UIButton type="submit" intent="primary" variant="subtle" size="sm">Ajouter</UIButton>
          </form>
        </UICardBase>

        <UICardBase intent="primary" variant="subtle" size="md" class="min-w-0">
          <p class="txt-overline text-primary-text">VISITE RAPIDE</p>
          <h2 class="mt-2 txt-h5">Faites de cet espace le vôtre</h2>
          <p class="mt-2 txt-caption text-neutral-text-subtle">
            Une visite guidée présente l’essentiel sans quitter votre espace de travail.
          </p>
          <div class="mt-5 flex items-center justify-between gap-3">
            <span class="txt-mono-caption text-neutral-text-muted"
              >3 étapes courtes · environ 1 min</span
            ><UIButton type="button" intent="primary" size="sm" @click="startTour"
              >Faire la visite</UIButton
            >
          </div>
        </UICardBase>
      </div>
    </div>

    <UITour :tour="productTour" intent="primary" size="md" show-progress-bar />
    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
  </main>
</template>
