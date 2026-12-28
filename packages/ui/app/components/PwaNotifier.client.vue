<script setup lang="ts">
import { useNuxtApp } from '#app'
import { useI18n } from 'vue-i18n'

const toaster = useToast()
const { $pwa } = useNuxtApp()
const { t } = useI18n()

const hasShownOfflineReadyToast = ref(false)
const hasShownUpdateToast = ref(false)

watch(
  [() => $pwa?.offlineReady, toaster],
  ([offlineReady, toasterInstance]) => {
    if (!offlineReady || !toasterInstance || hasShownOfflineReadyToast.value) {
      return
    }

    toasterInstance.success({
      closable: true,
      description: t('pwa:offlineReady.description'),
      title: t('pwa:offlineReady.title'),
    })
    hasShownOfflineReadyToast.value = true
  },
  { immediate: true },
)

watch(
  [() => $pwa?.needRefresh, toaster],
  ([needRefresh, toasterInstance]) => {
    if (!needRefresh) {
      hasShownUpdateToast.value = false
      return
    }

    if (!toasterInstance || hasShownUpdateToast.value) {
      return
    }

    toasterInstance.create({
      action: {
        label: t('pwa:updateAvailable.reloadLabel'),
        onClick: () => {
          void $pwa?.updateServiceWorker()
        },
      },
      closable: true,
      description: t('pwa:updateAvailable.description'),
      title: t('pwa:updateAvailable.title'),
      type: 'info',
    })

    hasShownUpdateToast.value = true
  },
  { immediate: true },
)
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
