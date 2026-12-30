<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormCheckbox from '~ui/app/components/Form/Checkbox.vue'
import UILink from '~ui/app/components/Link.vue'
import UIProgress from '~ui/app/components/Progress/index.vue'

interface SetupStep {
  description: string
  id: string
  title: string
}

const steps: readonly SetupStep[] = [
  {
    description: 'Choisissez un nom et ajoutez quelques détails pour reconnaître votre espace.',
    id: 'workspace',
    title: 'Personnalisez votre espace',
  },
  {
    description: 'Invitez vos collègues pour partager projets, fichiers et commentaires.',
    id: 'team',
    title: 'Invitez votre équipe',
  },
  {
    description: 'Ajoutez vos premiers visuels et documents de référence.',
    id: 'media',
    title: 'Importez vos ressources',
  },
  {
    description: 'Créez un projet pour organiser votre prochain lancement.',
    id: 'project',
    title: 'Créez votre premier projet',
  },
]
const completed = shallowRef<string[]>(['workspace'])
const currentStep = computed(
  () => steps.find((step) => !completed.value.includes(step.id)) ?? steps.at(-1)!,
)
const progress = computed(() => Math.round((completed.value.length / steps.length) * 100))
const progressTranslations = { value: () => 'Configuration terminée' }
const announcement = shallowRef('')
const allComplete = computed(() => completed.value.length === steps.length)

function completeCurrentStep() {
  if (allComplete.value) {
    announcement.value = 'Votre espace est prêt. Bienvenue dans Northstar Studio.'
    return
  }
  const step = currentStep.value
  if (!completed.value.includes(step.id)) completed.value = [...completed.value, step.id]
  announcement.value = `${step.title} terminé.`
}

function completeStep(step: SetupStep, checked: boolean | 'indeterminate') {
  if (checked === true && !completed.value.includes(step.id)) {
    completed.value = [...completed.value, step.id]
    announcement.value = `${step.title} marqué comme terminé.`
  } else if (checked === false && completed.value.includes(step.id)) {
    completed.value = completed.value.filter((id) => id !== step.id)
    announcement.value = `${step.title} marqué comme à faire.`
  }
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text">
    <div class="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 lg:grid-cols-2">
      <section
        class="flex flex-col px-4 py-6 sm:px-8 lg:px-12 lg:py-10"
        aria-labelledby="welcome-title"
      >
        <UILink
          to="#welcome"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'mb-12 flex w-fit items-center gap-3 text-neutral-text no-underline hover:no-underline',
          }"
        >
          <span
            class="grid size-10 place-items-center rounded-xl bg-primary-fill-subtle font-semibold text-primary-text"
            aria-hidden="true"
            >N</span
          >
          <span
            ><span class="txt-label block">Northstar Studio</span
            ><span class="txt-caption block text-neutral-text-muted">Espace de travail</span></span
          >
        </UILink>
        <div class="my-auto w-full max-w-2xl">
          <p class="txt-overline mb-3 text-primary-text">VOTRE ESPACE PREND FORME</p>
          <h1 id="welcome-title" class="txt-h3 mb-4 text-neutral-text">Bienvenue, Camille.</h1>
          <p class="txt-body mb-8 max-w-xl text-neutral-text-subtle">
            Quelques étapes simples pour installer votre espace de travail et commencer à créer
            ensemble.
          </p>
          <UICardBase variant="subtle" intent="neutral" size="lg" class="mb-6">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div class="min-w-0">
                <p class="txt-caption mb-1 text-neutral-text-muted">PROCHAINE ÉTAPE</p>
                <h2 class="txt-h5 mb-2 text-neutral-text">{{ currentStep.title }}</h2>
                <p class="txt-caption max-w-lg text-neutral-text-subtle">
                  {{ currentStep.description }}
                </p>
              </div>
              <UIBadge
                :label="allComplete ? 'Terminé' : `${completed.length} / ${steps.length}`"
                :intent="allComplete ? 'success' : 'primary'"
                size="sm"
                variant="subtle"
              />
            </div>
            <div class="mt-6 flex flex-col gap-3">
              <UIButton intent="primary" @click="completeCurrentStep"
                >{{ allComplete ? 'Terminer la configuration' : 'Continuer' }}
                <span aria-hidden="true">→</span></UIButton
              >
              <p class="txt-caption text-neutral-text-muted">
                Environ 3 minutes · vous pourrez modifier ces choix plus tard.
              </p>
            </div>
          </UICardBase>
          <p class="txt-caption text-neutral-text-muted">
            Vous préférez explorer d’abord ?
            <UILink to="#checklist" intent="primary" :ui="{ root: 'font-medium' }"
              >Passer la configuration</UILink
            >
          </p>
        </div>
        <footer
          class="txt-caption mt-12 flex flex-wrap items-center justify-between gap-3 text-neutral-text-muted"
        >
          <span>© 2024 Northstar Studio</span
          ><UILink
            to="#help"
            intent="neutral"
            :ui="{ root: 'text-neutral-text-subtle underline-offset-2' }"
            >Besoin d’aide ?</UILink
          >
        </footer>
      </section>

      <aside
        id="checklist"
        class="border-t border-neutral-border-subtle bg-neutral-bg-subtle px-4 py-8 sm:px-8 lg:border-l lg:border-t-0 lg:px-10 lg:py-12"
      >
        <div class="mx-auto flex h-full w-full max-w-xl flex-col justify-center">
          <div class="mb-8 flex items-end justify-between gap-4">
            <div>
              <p class="txt-overline mb-2 text-neutral-text-muted">MISE EN ROUTE</p>
              <h2 class="txt-h5 text-neutral-text">Votre checklist</h2>
            </div>
            <span class="txt-mono-caption text-neutral-text-muted"
              >{{ completed.length }} sur {{ steps.length }}</span
            >
          </div>
          <UIProgress
            :model-value="progress"
            :translations="progressTranslations"
            intent="primary"
            size="md"
            :ui="{ root: 'mb-8 grid-cols-1', valueText: 'sr-only' }"
          />
          <ol class="flex flex-col gap-3">
            <li v-for="(step, index) in steps" :key="step.id">
              <UICardBase
                variant="default"
                intent="neutral"
                size="sm"
                :class="completed.includes(step.id) ? 'border-primary-border-subtle' : ''"
              >
                <div class="flex items-start gap-3">
                  <span
                    class="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border text-sm font-semibold"
                    :class="
                      completed.includes(step.id)
                        ? 'border-success-border bg-success-surface-subtle text-success-text'
                        : 'border-neutral-border text-neutral-text-muted'
                    "
                    aria-hidden="true"
                    >{{ completed.includes(step.id) ? '✓' : index + 1 }}</span
                  >
                  <span class="sr-only">{{
                    completed.includes(step.id) ? 'Étape terminée :' : `Étape ${index + 1} :`
                  }}</span>
                  <div class="min-w-0 flex-1">
                    <h3 class="txt-label mb-1 text-neutral-text">{{ step.title }}</h3>
                    <p class="txt-caption text-neutral-text-muted">{{ step.description }}</p>
                  </div>
                  <UIFormCheckbox
                    :model-value="completed.includes(step.id)"
                    :label="`Marquer ${step.title} terminé`"
                    size="sm"
                    :ui="{ label: 'sr-only' }"
                    @update:model-value="completeStep(step, $event)"
                  />
                </div>
              </UICardBase>
            </li>
          </ol>
          <UICardBase variant="subtle" intent="primary" size="sm" class="mt-6">
            <p class="txt-label mb-1 text-neutral-text">Un petit conseil</p>
            <p class="txt-caption text-neutral-text-subtle">
              Invitez votre équipe dès maintenant : tout le monde pourra contribuer dès le premier
              projet.
            </p>
          </UICardBase>
        </div>
      </aside>
      <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
    </div>
  </main>
</template>
