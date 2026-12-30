<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFileUpload from '~ui/app/components/FileUpload/index.vue'
import UISlider from '~ui/app/components/Form/Slider/index.vue'
import UISwitch from '~ui/app/components/Switch.vue'

const productUpdates = shallowRef(true)
const weeklyDigest = shallowRef(false)
const savingsAmount = shallowRef([680])
const volume = shallowRef([68])
const uploads = shallowRef<File[]>([])
const bookingDate = shallowRef('2026-12-30')
const bookingTime = shallowRef('10:30')
const feedback = shallowRef<number | null>(null)
const notice = shallowRef('')
const savingsProgress = computed(() => Math.round((savingsAmount.value[0] ?? 0) / 12))

function savePreferences() {
  notice.value = 'Préférences enregistrées sur cet appareil.'
}

function confirmBooking() {
  notice.value = `Demande de rendez-vous prête pour le ${bookingDate.value} à ${bookingTime.value}.`
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="forms-workflow-title">
    <header class="border-b border-neutral-border bg-neutral-surface">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#main-content" class="txt-label text-neutral-text no-underline">Northstar</a>
        <p class="txt-caption m-0 text-neutral-text-subtle">
          Espace personnel · Démonstration locale
        </p>
      </div>
    </header>

    <div id="main-content" class="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
      <div class="mb-8 max-w-2xl">
        <p class="txt-caption mb-2 font-semibold tracking-widest text-primary-text">VOTRE ESPACE</p>
        <h1 id="forms-workflow-title" class="txt-h2 mb-3">Préférences & projets</h1>
        <p class="txt-base m-0 text-neutral-text-subtle">
          Quelques réglages pour personnaliser votre expérience. Chaque carte fonctionne localement.
        </p>
      </div>

      <div class="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        <UICardBase class="p-5 sm:p-6" aria-labelledby="notifications-title">
          <div class="mb-5 flex items-start justify-between gap-3">
            <div>
              <p class="txt-caption mb-1 text-neutral-text-subtle">COMMUNICATION</p>
              <h2 id="notifications-title" class="txt-h5 mb-1">Notifications</h2>
              <p class="txt-caption m-0 text-neutral-text-subtle">
                Choisissez ce qui arrive dans votre boîte.
              </p>
            </div>
            <span
              aria-hidden="true"
              class="grid size-10 shrink-0 place-items-center rounded-full bg-primary-surface txt-h5 text-primary-text"
              >✳</span
            >
          </div>
          <div class="space-y-4">
            <UISwitch v-model:model-value="productUpdates" label="Actualités produit" />
            <p class="txt-small -mt-2 mb-0 pl-11 text-neutral-text-subtle">
              Nouveautés et conseils, au fil de l’eau.
            </p>
            <UISwitch
              v-model:model-value="weeklyDigest"
              label="Résumé hebdomadaire"
              intent="neutral"
            />
          </div>
          <UIButton class="mt-5 w-full" intent="primary" variant="solid" @click="savePreferences"
            >Enregistrer les préférences</UIButton
          >
        </UICardBase>

        <UICardBase class="p-5 sm:p-6" aria-labelledby="savings-title">
          <div class="mb-5 flex items-start justify-between gap-3">
            <div>
              <p class="txt-caption mb-1 text-neutral-text-subtle">OBJECTIF 2027</p>
              <h2 id="savings-title" class="txt-h5 mb-1">Projet évasion</h2>
              <p class="txt-caption m-0 text-neutral-text-subtle">
                Un peu chaque mois, le voyage se rapproche.
              </p>
            </div>
            <span
              aria-hidden="true"
              class="grid size-10 shrink-0 place-items-center rounded-full bg-accent-surface txt-h5 text-accent-text"
              >↗</span
            >
          </div>
          <div class="mb-4 flex items-baseline justify-between gap-3">
            <p class="txt-h3 m-0">{{ savingsAmount[0] }} €</p>
            <p class="txt-caption m-0 text-neutral-text-subtle">sur 1 200 €</p>
          </div>
          <div
            class="mb-5 h-2 overflow-hidden rounded-full bg-neutral-fill-subtle-hover"
            role="progressbar"
            aria-label="Avancement de l’objectif d’épargne"
            :aria-valuenow="savingsProgress"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              class="h-full rounded-full bg-primary-fill transition-[width]"
              :style="{ width: `${savingsProgress}%` }"
            />
          </div>
          <UISlider
            v-model="savingsAmount"
            label="Montant épargné"
            :min="0"
            :max="1200"
            :step="20"
            :format-value="(value) => `${value} €`"
          />
          <p class="txt-small mt-3 mb-0 text-neutral-text-subtle">
            Objectif mensuel conseillé : 100 €
          </p>
        </UICardBase>

        <UICardBase class="p-5 sm:p-6" aria-labelledby="volume-title">
          <div class="mb-6 flex items-start justify-between gap-3">
            <div>
              <p class="txt-caption mb-1 text-neutral-text-subtle">CONFORT D’ÉCOUTE</p>
              <h2 id="volume-title" class="txt-h5 mb-1">Volume</h2>
              <p class="txt-caption m-0 text-neutral-text-subtle">Réglez votre niveau préféré.</p>
            </div>
            <span
              aria-hidden="true"
              class="grid size-10 shrink-0 place-items-center rounded-full bg-secondary-surface txt-h5 text-secondary-text"
              >♫</span
            >
          </div>
          <UISlider
            v-model="volume"
            label="Volume général"
            :min="0"
            :max="100"
            :step="1"
            :format-value="(value) => `${value} %`"
          />
          <div class="mt-5 flex items-center justify-between border-t border-neutral-border pt-4">
            <div>
              <p class="txt-label m-0">Son des notifications</p>
              <p class="txt-small mt-1 mb-0 text-neutral-text-subtle">Jouer un son à l’arrivée.</p>
            </div>
            <UISwitch label="Son des notifications" hide-label v-model:model-value="weeklyDigest" />
          </div>
        </UICardBase>

        <UICardBase class="p-5 sm:p-6" aria-labelledby="upload-title">
          <div class="mb-4">
            <p class="txt-caption mb-1 text-neutral-text-subtle">À PARTAGER</p>
            <h2 id="upload-title" class="txt-h5 mb-1">Ajouter un document</h2>
            <p class="txt-caption m-0 text-neutral-text-subtle">PDF ou image, jusqu’à 10 Mo.</p>
          </div>
          <UIFileUpload
            v-model="uploads"
            label="Fichier du projet"
            accept="application/pdf,image/*"
            :max-files="2"
            :max-file-size="10485760"
            dropzone
            dropzone-text="Déposez un fichier ici ou parcourez vos documents"
            trigger-text="Parcourir les fichiers"
            clearable
            clear-text="Tout retirer"
            file-invalid-type-text="Choisissez un PDF ou une image."
            file-too-large-text="La taille maximale est de 10 Mo."
          />
          <p class="txt-small mt-3 mb-0 text-neutral-text-subtle">
            Fichiers de démonstration uniquement, aucun envoi réseau.
          </p>
        </UICardBase>

        <UICardBase class="p-5 sm:p-6" aria-labelledby="booking-title">
          <div class="mb-5 flex items-start justify-between gap-3">
            <div>
              <p class="txt-caption mb-1 text-neutral-text-subtle">PRENONS LE TEMPS</p>
              <h2 id="booking-title" class="txt-h5 mb-1">Réserver un échange</h2>
              <p class="txt-caption m-0 text-neutral-text-subtle">
                Un créneau de 25 minutes avec notre équipe.
              </p>
            </div>
            <span
              aria-hidden="true"
              class="grid size-10 shrink-0 place-items-center rounded-full bg-secondary-surface txt-h5 text-secondary-text"
              >◷</span
            >
          </div>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label class="txt-label flex flex-col gap-2"
              >Date
              <input
                v-model="bookingDate"
                class="min-h-11 rounded-xs border border-neutral-border bg-neutral-surface px-3 text-neutral-text focus-visible:focus-ring"
                type="date"
                name="booking-date"
              />
            </label>
            <label class="txt-label flex flex-col gap-2"
              >Heure
              <select
                v-model="bookingTime"
                class="min-h-11 rounded-xs border border-neutral-border bg-neutral-surface px-3 text-neutral-text focus-visible:focus-ring"
                name="booking-time"
              >
                <option value="09:00">09:00</option>
                <option value="10:30">10:30</option>
                <option value="14:00">14:00</option>
                <option value="15:30">15:30</option>
              </select>
            </label>
          </div>
          <UIButton class="mt-5 w-full" intent="secondary" variant="outline" @click="confirmBooking"
            >Choisir ce créneau</UIButton
          >
        </UICardBase>

        <UICardBase class="p-5 sm:p-6" aria-labelledby="feedback-title">
          <div class="mb-5">
            <p class="txt-caption mb-1 text-neutral-text-subtle">VOTRE AVIS COMPTE</p>
            <h2 id="feedback-title" class="txt-h5 mb-1">Comment s’est passée votre visite ?</h2>
            <p class="txt-caption m-0 text-neutral-text-subtle">
              Une note suffit à nous aider à progresser.
            </p>
          </div>
          <fieldset class="m-0 border-0 p-0">
            <legend class="txt-label mb-3">Votre satisfaction</legend>
            <div class="flex flex-wrap gap-1" role="radiogroup" aria-label="Votre satisfaction">
              <button
                v-for="rating in [1, 2, 3, 4, 5]"
                :key="rating"
                type="button"
                role="radio"
                :aria-checked="feedback === rating"
                :aria-label="`${rating} sur 5`"
                class="grid size-9 place-items-center rounded-xs border border-neutral-border bg-neutral-surface txt-label text-neutral-text transition-colors hover:border-primary-border hover:bg-primary-surface focus-visible:focus-ring aria-checked:border-primary-border-strong aria-checked:bg-primary-surface aria-checked:text-primary-text"
                @click="feedback = rating"
              >
                {{ rating }}
              </button>
            </div>
          </fieldset>
          <label class="txt-label mt-5 flex flex-col gap-2"
            >Un détail à partager ?
            <textarea
              class="min-h-20 resize-y rounded-xs border border-neutral-border bg-neutral-surface p-3 text-neutral-text focus-visible:focus-ring"
              name="feedback-comment"
              placeholder="Votre message (facultatif)"
            />
          </label>
          <p v-if="feedback" class="txt-caption mt-3 mb-0 text-success-text" role="status">
            Merci, votre note de {{ feedback }} sur 5 est enregistrée localement.
          </p>
        </UICardBase>
      </div>

      <p v-if="notice" class="txt-caption mt-5 mb-0 text-success-text" role="status">
        {{ notice }}
      </p>
      <p class="txt-small mt-8 mb-0 text-center text-neutral-text-subtle">
        Vos choix restent dans cette démonstration Storybook.
      </p>
    </div>
  </main>
</template>
