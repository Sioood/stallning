<script setup lang="ts">
import { ref } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIButton from '~ui/app/components/Button.vue'
import UIDialog from '~ui/app/components/Dialog/index.vue'

const confirmOpen = ref(false)
const deleted = ref(false)

function openConfirm() {
  confirmOpen.value = true
}

function confirmDelete() {
  deleted.value = true
  confirmOpen.value = false
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <UIButton
      intent="error"
      variant="subtle"
      text="Supprimer le projet"
      class="w-full"
      @click="openConfirm"
    />
    <UIDialog
      v-model:open="confirmOpen"
      hide-trigger
      title="Supprimer le projet ?"
      description="Cette action est irréversible. Toutes les données seront perdues."
      size="sm"
    >
      <template #footer>
        <UIButton variant="subtle" intent="neutral" text="Annuler" @click="confirmOpen = false" />
        <UIButton intent="error" text="Supprimer" @click="confirmDelete" />
      </template>
    </UIDialog>
    <UIAlert
      v-if="deleted"
      type="error"
      title="Projet supprimé"
      description="Le projet a été retiré de votre espace."
    />
  </div>
</template>
