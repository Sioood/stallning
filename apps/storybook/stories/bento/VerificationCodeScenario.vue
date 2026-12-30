<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIButton from '~ui/app/components/Button.vue'
import UIFormPinInput from '~ui/app/components/Form/PinInput.vue'

const code = ref('')
const verified = ref(false)

const isComplete = computed(() => code.value.length === 4)

function verify() {
  if (!isComplete.value) return
  verified.value = true
}

watch(code, () => {
  verified.value = false
})
</script>

<template>
  <div class="flex flex-col gap-5">
    <UIFormPinInput v-model="code" label="Code de vérification" :count="4" />
    <UIAlert
      v-if="!verified"
      type="info"
      title="Vérifiez votre boîte mail"
      description="Un code à 4 chiffres vient d’être envoyé."
    />
    <UIAlert
      v-else
      type="success"
      title="Compte vérifié"
      description="Vous pouvez accéder à votre espace."
    />
    <UIButton
      intent="primary"
      text="Valider"
      class="w-full"
      :disabled="!isComplete"
      @click="verify"
    />
  </div>
</template>
