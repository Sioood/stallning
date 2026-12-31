<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import type { BasicColorSchema } from '@vueuse/core'

const { t, te } = useI18n()

const resolveLabel = (key: string, fallback: string) => (te(key) ? t(key) : fallback)

const mode = useColorMode({
  emitAuto: true,
  initialValue: 'auto',
})

const modes = ['light', 'dark', 'auto'] as const satisfies readonly BasicColorSchema[]

const { state, next } = useCycleList(modes, {
  initialValue: modes.includes(mode.value as BasicColorSchema)
    ? (mode.value as BasicColorSchema)
    : 'auto',
})

watchEffect(() => {
  mode.value = state.value
})

const iconName = computed(() => {
  switch (state.value) {
    case 'dark':
      return 'tabler:moon'
    case 'auto':
      return 'tabler:device-desktop'
    case 'light':
    default:
      return 'tabler:sun'
  }
})

const systemLabel = computed(() =>
  resolveLabel('theme.system', 'Thème système (cliquer pour clair)'),
)

const ariaLabel = computed(() => {
  switch (state.value) {
    case 'dark':
      return resolveLabel('theme.dark', 'Thème sombre (cliquer pour système)')
    case 'auto':
      return systemLabel.value
    case 'light':
    default:
      return resolveLabel('theme.light', 'Thème clair (cliquer pour sombre)')
  }
})
</script>

<template>
  <ClientOnly>
    <UIButton
      variant="ghost"
      intent="neutral"
      size="sm"
      :aria-label="ariaLabel"
      :title="ariaLabel"
      :on-click="() => next()"
    >
      <Icon :name="iconName" class="size-4" />
    </UIButton>
    <template #fallback>
      <UIButton
        variant="ghost"
        intent="neutral"
        size="sm"
        :aria-label="systemLabel"
        :title="systemLabel"
        disabled
      >
        <Icon name="tabler:device-desktop" class="size-4" />
      </UIButton>
    </template>
  </ClientOnly>
</template>
