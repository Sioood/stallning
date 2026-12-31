<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFileUpload from '~ui/app/components/FileUpload/index.vue'
import UIFormDatePicker from '~ui/app/components/Form/DatePicker/index.vue'
import UIFormRadioGroup from '~ui/app/components/Form/RadioGroup.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import UISlider from '~ui/app/components/Form/Slider/index.vue'
import UIFormTextarea from '~ui/app/components/Form/Textarea.vue'
import UILink from '~ui/app/components/Link.vue'
import UIProgress from '~ui/app/components/Progress/index.vue'
import UISwitch from '~ui/app/components/Switch.vue'

import type { SelectItem } from '~ui/app/components/Form/Select/index.vue'
import type { DateValue } from '@internationalized/date'

const productUpdates = shallowRef(true)
const weeklyDigest = shallowRef(false)
const soundNotifications = shallowRef(false)
const savingsAmount = shallowRef([680])
const volume = shallowRef([68])
const uploads = shallowRef<File[]>([])
const bookingDates = shallowRef<DateValue[]>([])
const bookingTime = shallowRef<string[]>(['10:30'])
const bookingTimeOptions: SelectItem[] = [
  { label: '09:00', value: '09:00' },
  { label: '10:30', value: '10:30' },
  { label: '14:00', value: '14:00' },
  { label: '15:30', value: '15:30' },
]
const feedbackOptions = [1, 2, 3, 4, 5].map((rating) => ({
  label: `${rating} sur 5`,
  value: String(rating),
}))
const feedback = shallowRef<string | null>(null)
const feedbackComment = shallowRef('')
const notice = shallowRef('')
const savingsProgress = computed(() => Math.round((savingsAmount.value[0] ?? 0) / 12))
const progressTranslations = { value: () => 'Avancement de l’objectif d’épargne' }

function savePreferences() {
  notice.value = 'Préférences enregistrées sur cet appareil.'
}

function confirmBooking() {
  const time = bookingTime.value[0] ?? ''
  const date = bookingDates.value[0]?.toString()
  notice.value = date
    ? `Demande de rendez-vous prête pour le ${date} à ${time}.`
    : `Demande de rendez-vous prête pour le créneau ${time}.`
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="forms-workflow-title">
    <header class="border-b border-neutral-border bg-neutral-surface">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <UILink
          to="#main-content"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'inline-flex min-h-6 items-center txt-label text-neutral-text no-underline hover:no-underline',
          }"
          >Northstar</UILink
        >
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
        <section aria-labelledby="notifications-title">
          <UICardBase :ui="{ body: 'p-5 sm:p-6' }">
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
            <UIButton class="mt-5 w-full" intent="primary" @click="savePreferences"
              >Enregistrer les préférences</UIButton
            >
          </UICardBase>
        </section>

        <section aria-labelledby="savings-title">
          <UICardBase :ui="{ body: 'p-5 sm:p-6' }">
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
            <UIProgress
              :model-value="savingsProgress"
              :translations="progressTranslations"
              intent="primary"
              :ui="{ root: 'mb-5 grid-cols-1', valueText: 'sr-only' }"
            />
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
        </section>

        <section aria-labelledby="volume-title">
          <UICardBase :ui="{ body: 'p-5 sm:p-6' }">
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
                <p class="txt-small mt-1 mb-0 text-neutral-text-subtle">
                  Jouer un son à l’arrivée.
                </p>
              </div>
              <UISwitch
                label="Son des notifications"
                v-model:model-value="soundNotifications"
                :ui="{ label: 'sr-only' }"
              />
            </div>
          </UICardBase>
        </section>

        <section aria-labelledby="upload-title">
          <UICardBase :ui="{ body: 'p-5 sm:p-6' }">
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
        </section>

        <section aria-labelledby="booking-title">
          <UICardBase :ui="{ body: 'p-5 sm:p-6' }">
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
            <div class="grid grid-cols-1 gap-4">
              <div class="flex min-w-0 flex-col gap-2">
                <label class="txt-label text-primary-text" for="booking-date-input">Date</label>
                <UIFormDatePicker
                  v-model="bookingDates"
                  :ids="{ input: () => 'booking-date-input' }"
                  name="booking-date"
                  placeholder="JJ/MM/AAAA"
                  trigger-placement="inner-trailing"
                  :portalled="false"
                />
              </div>
              <div class="flex min-w-0 flex-col gap-2">
                <label
                  id="booking-time-label"
                  class="txt-label text-primary-text"
                  for="booking-time-trigger"
                  >Heure</label
                >
                <UIFormSelect
                  v-model="bookingTime"
                  :items="bookingTimeOptions"
                  id="booking-time-select"
                  :ids="{ label: 'booking-time-label', trigger: 'booking-time-trigger' }"
                  name="booking-time"
                  :portalled="false"
                />
              </div>
            </div>
            <UIButton
              class="mt-5 w-full"
              intent="secondary"
              variant="subtle"
              @click="confirmBooking"
              >Choisir ce créneau</UIButton
            >
          </UICardBase>
        </section>

        <section aria-labelledby="feedback-title">
          <UICardBase :ui="{ body: 'p-5 sm:p-6' }">
            <div class="mb-5">
              <p class="txt-caption mb-1 text-neutral-text-subtle">VOTRE AVIS COMPTE</p>
              <h2 id="feedback-title" class="txt-h5 mb-1">Comment s’est passée votre visite ?</h2>
              <p class="txt-caption m-0 text-neutral-text-subtle">
                Une note suffit à nous aider à progresser.
              </p>
            </div>
            <UIFormRadioGroup
              v-model="feedback"
              label="Votre satisfaction"
              name="feedback-rating"
              orientation="horizontal"
              :items="feedbackOptions"
              :ui="{ group: 'gap-2' }"
            />
            <div class="mt-5">
              <UIFormTextarea
                v-model="feedbackComment"
                aria-label="Un détail à partager ?"
                label="Un détail à partager ?"
                name="feedback-comment"
                placeholder="Votre message (facultatif)"
                :rows="3"
              />
            </div>
            <p v-if="feedback" class="txt-caption mt-3 mb-0 text-success-text" role="status">
              Merci, votre note de {{ feedback }} sur 5 est enregistrée localement.
            </p>
          </UICardBase>
        </section>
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
