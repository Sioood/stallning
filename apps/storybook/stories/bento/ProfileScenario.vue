<script setup lang="ts">
import { computed, ref } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIFormTextarea from '~ui/app/components/Form/Textarea.vue'

const savedName = ref('Marie Dupont')
const savedBio = ref('Designer produit chez Stallning.')
const name = ref(savedName.value)
const bio = ref(savedBio.value)

const isDirty = computed(() => name.value !== savedName.value || bio.value !== savedBio.value)

const statusLabel = computed(() => (isDirty.value ? 'Modifié' : 'Enregistré'))
const statusIntent = computed(() => (isDirty.value ? 'warning' : 'success'))

function saveProfile() {
  savedName.value = name.value
  savedBio.value = bio.value
}
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex items-center justify-between gap-2">
      <span class="txt-caption text-neutral-text-subtle">Profil public</span>
      <UIBadge :intent="statusIntent" :label="statusLabel" size="sm" />
    </div>
    <UIFormInput v-model="name" label="Nom complet" aria-label="Nom complet" />
    <UIFormTextarea v-model="bio" label="Bio" aria-label="Bio" :rows="3" />
    <UIButton
      intent="primary"
      text="Enregistrer"
      class="w-full"
      :disabled="!isDirty"
      @click="saveProfile"
    />
  </div>
</template>
