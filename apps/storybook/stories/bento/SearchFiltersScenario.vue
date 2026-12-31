<script setup lang="ts">
import { computed, ref } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UIChip from '~ui/app/components/Chip.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import UIPopover from '~ui/app/components/Popover.vue'
import UISwitch from '~ui/app/components/Switch.vue'

const query = ref('')
const status = ref<string[]>([])
const filtersOpen = ref(false)
const showPremiumOnly = ref(false)
const filtersAnchorRef = ref<HTMLElement | null>(null)

const statusItems = [
  { label: 'Tous', value: 'all' },
  { label: 'Actif', value: 'active' },
  { label: 'Archivé', value: 'archived' },
]

const allProjects = Array.from({ length: 24 }, (_, index) => ({
  id: index + 1,
  name: `Projet ${index + 1}`,
  premium: index % 5 === 0,
  status: index % 4 === 0 ? 'archived' : 'active',
}))

const selectedStatus = computed(() => status.value[0] ?? 'all')

const selectedStatusLabel = computed(
  () => statusItems.find((item) => item.value === selectedStatus.value)?.label ?? 'Tous',
)

const filteredProjects = computed(() => {
  const search = query.value.trim().toLowerCase()

  return allProjects.filter((project) => {
    if (search && !project.name.toLowerCase().includes(search)) return false
    if (selectedStatus.value === 'active' && project.status !== 'active') return false
    if (selectedStatus.value === 'archived' && project.status !== 'archived') return false
    if (showPremiumOnly.value && !project.premium) return false
    return true
  })
})

const activeFilterLabels = computed(() => {
  const labels: string[] = []
  if (selectedStatus.value !== 'all') labels.push(selectedStatusLabel.value)
  if (showPremiumOnly.value) labels.push('Premium')
  return labels
})

const filtersPopoverPositioning = computed(() => ({
  getAnchorRect: () => filtersAnchorRef.value?.getBoundingClientRect() ?? null,
  placement: 'bottom-end' as const,
}))
</script>

<template>
  <div class="flex flex-col gap-4">
    <UIFormInput
      v-model="query"
      label="Rechercher"
      aria-label="Rechercher"
      placeholder="Nom du projet…"
      helper-text="Recherche full-text sur les projets"
      size="sm"
    >
      <template #trailing>
        <span ref="filtersAnchorRef" class="join-item inline-flex shrink-0 items-stretch">
          <UIButton
            variant="subtle"
            intent="neutral"
            size="sm"
            text="Filtres"
            class="join-item"
            :aria-expanded="filtersOpen"
            @click="filtersOpen = !filtersOpen"
          />
        </span>
      </template>
    </UIFormInput>

    <UIPopover
      v-model:open="filtersOpen"
      :auto-focus="false"
      :close-on-interact-outside="false"
      :positioning="filtersPopoverPositioning"
      title="Filtres"
      :ui="{ content: 'overflow-visible' }"
    >
      <template #triggers>
        <span class="hidden" aria-hidden="true" />
      </template>
      <template #content>
        <div class="flex min-w-48 flex-col gap-4">
          <label
            id="search-status-label"
            for="search-status-trigger"
            class="txt-label text-neutral-text"
          >
            Statut
          </label>
          <UIFormSelect
            id="search-status"
            v-model="status"
            :ids="{ label: 'search-status-label', trigger: 'search-status-trigger' }"
            :items="statusItems"
            placeholder="Choisir…"
            size="sm"
            :portalled="false"
            :ui="{ content: 'relative z-10' }"
          />
          <UISwitch v-model="showPremiumOnly" label="Premium uniquement" size="sm" />
        </div>
      </template>
    </UIPopover>

    <div v-if="activeFilterLabels.length > 0" class="flex flex-wrap gap-2">
      <UIChip
        v-for="label in activeFilterLabels"
        :key="label"
        :label="label"
        size="sm"
        intent="neutral"
        :on-icon-action="false"
      />
    </div>

    <p class="txt-caption text-neutral-text-subtle">
      {{ filteredProjects.length }} résultat{{ filteredProjects.length > 1 ? 's' : '' }}
      <span v-if="selectedStatus !== 'all'"> · {{ selectedStatusLabel }}</span>
    </p>

    <ul
      v-if="filteredProjects.length > 0"
      class="flex max-h-48 flex-col gap-0 overflow-y-auto"
      aria-label="Projets filtrés"
      tabindex="0"
    >
      <li
        v-for="project in filteredProjects"
        :key="project.id"
        class="txt-caption flex items-center justify-between gap-2 border-b border-neutral-border-subtle py-2.5"
      >
        <span class="min-w-0 truncate text-neutral-text">{{ project.name }}</span>
        <div class="flex shrink-0 items-center gap-1.5">
          <UIBadge v-if="project.premium" intent="accent" label="Premium" size="sm" />
          <UIChip
            :label="project.status === 'active' ? 'Actif' : 'Archivé'"
            size="sm"
            :intent="project.status === 'active' ? 'primary' : 'neutral'"
            :on-icon-action="false"
          />
        </div>
      </li>
    </ul>

    <p v-else class="txt-caption text-neutral-text-subtle">
      Aucun projet ne correspond aux filtres.
    </p>
  </div>
</template>
