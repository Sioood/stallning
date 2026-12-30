<script setup lang="ts">
/** Free-form tags alongside a searchable single-select combobox. */

import { ref } from 'vue'

import UIChip from '~ui/app/components/Chip.vue'
import UIFormCombobox from '~ui/app/components/Form/Combobox/index.vue'
import UIFormTagsInput from '~ui/app/components/Form/TagsInput/index.vue'

const tags = ref<string[]>(['design-system', 'a11y'])
const owner = ref<string[]>(['marie'])

const suggestions = [
  { label: 'design-system', value: 'design-system' },
  { label: 'a11y', value: 'a11y' },
  { label: 'tokens', value: 'tokens' },
  { label: 'storybook', value: 'storybook' },
  { label: 'performance', value: 'performance' },
]

const owners = [
  { label: 'Marie Dupont', value: 'marie' },
  { label: 'Ahmed Benali', value: 'ahmed' },
  { label: 'Clara Nguyen', value: 'clara' },
]
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex flex-col gap-2">
      <label
        id="tag-editor-tags-label"
        for="tag-editor-tags-input"
        class="txt-label text-neutral-text"
      >
        Étiquettes
      </label>
      <UIFormTagsInput
        v-model="tags"
        :items="suggestions"
        :ids="{ label: 'tag-editor-tags-label', input: 'tag-editor-tags-input' }"
        placeholder="Ajouter une étiquette…"
        helper-text="Entrée pour valider, Retour arrière pour supprimer."
      />
    </div>

    <div class="flex flex-col gap-2">
      <label
        id="tag-editor-owner-label"
        for="tag-editor-owner-input"
        class="txt-label text-neutral-text"
      >
        Responsable
      </label>
      <UIFormCombobox
        v-model="owner"
        :items="owners"
        :ids="{ label: 'tag-editor-owner-label', input: 'tag-editor-owner-input' }"
        placeholder="Rechercher…"
      />
    </div>

    <div v-if="tags.length" class="flex flex-wrap gap-1.5">
      <UIChip v-for="tag in tags" :key="tag" :label="tag" size="sm" intent="neutral" />
    </div>
  </div>
</template>
