<script setup lang="ts">
import {
  ROLE_INDEX,
  type RoleIndexTheme,
} from '~ui/app/components/Foundations/token-index.generated'
import { useDocumentTheme } from '~ui/app/components/Foundations/useDocumentTheme'

/**
 * Which role tokens read each palette stop, taken from the generated index so this
 * documentation cannot drift from the tokens. Keyed on the live theme, because the dark
 * mapping is deliberately not a mirror of the light one.
 */

const STOPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

const GROUPS = [
  { families: ['primary', 'secondary', 'accent'], label: 'Base' },
  { families: ['neutral', 'info', 'success', 'warning', 'error'], label: 'Sémantiques' },
  {
    families: ['gray', 'red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink'],
    label: 'Échelles brutes',
  },
] as const

const theme = useDocumentTheme()

function rolesForStop(triggerValue: string | null): readonly string[] {
  if (!triggerValue) return []
  const stop = Number(triggerValue) as keyof (typeof ROLE_INDEX)['light']
  const activeTheme: RoleIndexTheme = theme.value
  return ROLE_INDEX[activeTheme][stop] ?? []
}
</script>

<template>
  <div class="flex flex-col gap-6 p-6">
    <div>
      <p class="txt-overline mb-1 text-neutral-text-muted">Rôles</p>
      <h3 class="txt-h5 text-neutral-text">Index des rôles par palier</h3>
      <p class="txt-caption mt-1 text-neutral-text-subtle">
        Survole ou focus un palier pour voir les rôles qui le lisent dans le thème actif ({{
          theme
        }}). Le mapping sombre n'est pas un miroir du clair.
      </p>
    </div>

    <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <span class="hidden w-20 shrink-0 sm:block" />
      <div class="flex min-w-0 flex-1">
        <span
          v-for="stop in STOPS"
          :key="stop"
          class="txt-mono-small min-w-0 flex-1 overflow-hidden text-center text-neutral-text-muted"
        >
          {{ stop }}
        </span>
      </div>
    </div>

    <div class="flex flex-col gap-8">
      <section v-for="group in GROUPS" :key="group.label" class="flex flex-col gap-2">
        <p class="txt-mono-caption text-neutral-text-subtle">{{ group.label }}</p>
        <div
          v-for="family in group.families"
          :key="family"
          class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"
          :data-family="family"
        >
          <span class="txt-mono-caption w-20 shrink-0 text-neutral-text-muted">
            {{ family }}
          </span>
          <UITooltip :positioning="{ placement: 'top', gutter: 8 }" :open-delay="100">
            <template #triggers="{ trigger: Trigger }">
              <div class="flex min-w-0 flex-1 overflow-hidden border border-neutral-border-subtle">
                <component
                  :is="Trigger"
                  v-for="stop in STOPS"
                  :key="stop"
                  :value="String(stop)"
                  :aria-label="`${family} ${stop}`"
                  class="h-8 min-w-0 flex-1 cursor-default p-0 focus-visible:outline-2 focus-visible:outline-primary-border"
                  :style="{ backgroundColor: `var(--color-${family}-${stop})` }"
                />
              </div>
            </template>

            <template #content="{ triggerValue }">
              <div v-if="triggerValue" class="flex max-w-64 flex-col gap-1 normal-case">
                <span class="font-bold">{{ family }} · {{ triggerValue }} · {{ theme }}</span>
                <span
                  v-for="role in rolesForStop(triggerValue)"
                  :key="role"
                  class="text-neutral-text-subtle"
                >
                  {{ role }}
                </span>
              </div>
            </template>
          </UITooltip>
        </div>
      </section>
    </div>
  </div>
</template>
