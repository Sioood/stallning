<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import type { MenuListEntry } from '@/components/Menu/index.vue'

defineOptions({ inheritAttrs: false })

defineProps<{
  items: MenuListEntry[]
}>()

const { t, te } = useI18n()
const actionsLabel = computed(() =>
  te('table.rowActions') ? t('table.rowActions') : 'Row actions',
)
</script>

<template>
  <div class="inline-flex justify-end" @click.stop>
    <UIMenu :items intent="neutral" :show-indicator="false">
      <template #triggers="{ trigger: Trigger }">
        <component :is="Trigger" as-child>
          <UIButton
            intent="neutral"
            variant="ghost"
            size="sm"
            leading-icon="tabler:dots-vertical"
            :aria-label="actionsLabel"
          />
        </component>
      </template>
    </UIMenu>
  </div>
</template>
