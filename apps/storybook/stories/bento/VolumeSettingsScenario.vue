<script setup lang="ts">
import { ref, watch } from 'vue'

import UIDivider from '~ui/app/components/Divider.vue'
import UIFormSlider from '~ui/app/components/Form/Slider/index.vue'
import UISwitch from '~ui/app/components/Switch.vue'

const volume = ref([60])
const muted = ref(false)

watch(muted, (isMuted) => {
  if (isMuted) volume.value = [0]
})

watch(volume, (value) => {
  const level = value[0] ?? 0
  if (level > 0) muted.value = false
  if (level === 0) muted.value = true
})
</script>

<template>
  <div class="flex flex-col gap-5">
    <UIFormSlider v-model="volume" :min="0" :max="100" label="Volume" intent="primary" />
    <UIDivider />
    <UISwitch
      v-model="muted"
      label="Muet"
      :ui="{ root: 'w-full flex-row-reverse justify-between' }"
    />
  </div>
</template>
