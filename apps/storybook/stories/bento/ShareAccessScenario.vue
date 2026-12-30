<script setup lang="ts">
import { ref, watch } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIQRCode from '~ui/app/components/QRCode.vue'

const shareUrl = ref('https://stallning.dev/invite/a8f3k2')
const copied = ref(false)

async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    copied.value = true
  } catch {
    copied.value = false
  }
}

watch(shareUrl, () => {
  copied.value = false
})
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="mx-auto size-28">
      <UIQRCode v-model="shareUrl" intent="primary" />
    </div>
    <UIFormInput
      v-model="shareUrl"
      label="Lien d'invitation"
      aria-label="Lien d'invitation"
      read-only
    />
    <UIButton intent="primary" :text="copied ? 'Copié' : 'Copier le lien'" @click="copyLink" />
    <UIBadge v-if="copied" intent="success" label="Lien copié" size="sm" />
  </div>
</template>
