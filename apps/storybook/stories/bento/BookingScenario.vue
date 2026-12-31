<script setup lang="ts">
/** Date picker plus a stepper — the shape most booking flows need. */

import { computed, ref } from 'vue'

import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormDatePicker from '~ui/app/components/Form/DatePicker/index.vue'
import UIFormNumberInput from '~ui/app/components/Form/NumberInput.vue'

import type { DateValue } from '@internationalized/date'

const dates = ref<DateValue[]>([])
const guests = ref('2')
const nights = ref('3')

const summary = computed(() => {
  const [start] = dates.value
  if (!start) return null
  return `${start.toString()} · ${nights.value} nuit(s) · ${guests.value} personne(s)`
})
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex flex-col gap-2">
      <label
        id="booking-arrival-label"
        for="booking-arrival-input-0"
        class="txt-label text-neutral-text"
      >
        Arrivée
      </label>
      <UIFormDatePicker
        v-model="dates"
        :ids="{
          label: () => 'booking-arrival-label',
          input: (index: number) => `booking-arrival-input-${index}`,
        }"
      />
    </div>

    <div class="grid grid-cols-2 gap-3">
      <UIFormNumberInput
        v-model="guests"
        label="Personnes"
        aria-label="Personnes"
        :min="1"
        :max="12"
        :step="1"
      />
      <UIFormNumberInput
        v-model="nights"
        label="Nuits"
        aria-label="Nuits"
        :min="1"
        :max="30"
        :step="1"
      />
    </div>

    <UICardBase
      intent="neutral"
      variant="subtle"
      size="sm"
      :ui="{ body: 'flex items-center justify-between gap-3' }"
    >
      <span class="txt-overline text-neutral-text-muted">Récapitulatif</span>
      <span class="txt-mono-caption text-neutral-text">{{ summary ?? 'Choisir une date' }}</span>
    </UICardBase>
  </div>
</template>
