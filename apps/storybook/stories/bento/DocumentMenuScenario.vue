<script setup lang="ts">
import { ref } from 'vue'

import UICollapsible from '~ui/app/components/Collapsible.vue'
import UIMenu from '~ui/app/components/Menu/index.vue'
import UITooltip from '~ui/app/components/Tooltip.vue'

const menuOpen = ref(false)
const metadataOpen = ref(false)
const lastAction = ref<string | null>(null)

const menuItems = [
  {
    label: 'Nouveau',
    onSelect: () => {
      lastAction.value = 'Nouveau'
    },
    type: 'item' as const,
    value: 'new',
  },
  {
    label: 'Ouvrir…',
    onSelect: () => {
      lastAction.value = 'Ouvrir'
    },
    type: 'item' as const,
    value: 'open',
  },
  {
    label: 'Exporter',
    onSelect: () => {
      lastAction.value = 'Exporter'
    },
    type: 'item' as const,
    value: 'export',
  },
]
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <UIMenu
        v-model:open="menuOpen"
        trigger-text="Document"
        :items="menuItems"
        intent="neutral"
        size="sm"
      />
      <UITooltip content="Actions sur le document">
        <template #trigger>
          <span role="img" aria-label="Actions sur le document" class="inline-flex">
            <Icon
              name="tabler:info-circle"
              class="size-4 text-neutral-icon-subtle"
              aria-hidden="true"
            />
          </span>
        </template>
      </UITooltip>
    </div>
    <UICollapsible v-model="metadataOpen" heading="Métadonnées">
      <dl class="txt-caption flex flex-col gap-2 text-neutral-text-subtle">
        <div class="flex justify-between gap-2">
          <dt>Auteur</dt>
          <dd class="text-neutral-text">Marie Dupont</dd>
        </div>
        <div class="flex justify-between gap-2">
          <dt>Modifié</dt>
          <dd class="text-neutral-text">23 mai 2026</dd>
        </div>
      </dl>
    </UICollapsible>
    <p v-if="lastAction" class="txt-caption text-neutral-text-subtle">
      Dernière action : {{ lastAction }}
    </p>
  </div>
</template>
