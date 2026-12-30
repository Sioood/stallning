<script setup lang="ts">
import UIButton from '~ui/app/components/Button.vue'
import UIToast from '~ui/app/components/Toast.vue'
import { useToast } from '~ui/app/composables/useToast'

const toaster = useToast()

function notify(type: 'info' | 'success' | 'warning' | 'error') {
  const titles = {
    error: 'Erreur',
    info: 'Information',
    success: 'Succès',
    warning: 'Attention',
  } as const

  toaster.value?.[type]({
    closable: true,
    description: 'Notification de démonstration.',
    title: titles[type],
  })
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <p class="txt-caption text-neutral-text-subtle">Centre de notifications — toasts empilés</p>
    <div class="flex flex-wrap gap-2.5">
      <UIButton size="sm" variant="subtle" intent="info" text="Info" @click="notify('info')" />
      <UIButton
        size="sm"
        variant="subtle"
        intent="success"
        text="Succès"
        @click="notify('success')"
      />
      <UIButton
        size="sm"
        variant="subtle"
        intent="warning"
        text="Warning"
        @click="notify('warning')"
      />
      <UIButton size="sm" variant="subtle" intent="error" text="Erreur" @click="notify('error')" />
    </div>
    <UIToast v-if="toaster" />
  </div>
</template>
