<script setup lang="ts">
import { useMutationObserver, type BasicColorSchema } from '@vueuse/core'
import { useI18n } from 'vue-i18n'

import type { ButtonProps } from '~ui/app/components/Button.vue'

const props = withDefaults(defineProps<{ size?: ButtonProps['size'] }>(), {
  size: 'sm',
})

const { t, te } = useI18n()

const resolveLabel = (key: string, fallback: string) => (te(key) ? t(key) : fallback)

const modes = ['light', 'dark', 'auto'] as const satisfies readonly BasicColorSchema[]

type ThemeMode = (typeof modes)[number]

const mode = useColorMode({
  emitAuto: true,
  initialValue: 'auto',
})

/** Real current mode — never a stale copy captured at mount. */
const current = computed<ThemeMode>(() =>
  modes.includes(mode.value as ThemeMode) ? (mode.value as ThemeMode) : 'auto',
)

const next = computed<ThemeMode>(() => {
  const index = modes.indexOf(current.value)
  return modes[(index + 1) % modes.length]!
})

/** Mode actually reflected on `<html>`: `auto` resolves to the system preference. */
const resolved = computed<ThemeMode>(() =>
  current.value === 'auto' ? (mode.state.value === 'dark' ? 'dark' : 'light') : current.value,
)

const htmlElement = computed(() =>
  typeof document === 'undefined' ? null : document.documentElement,
)

/** External class changes (Storybook toolbar, another toggle) become the source of truth. */
function syncFromDocument() {
  const el = htmlElement.value
  if (!el) return
  const actual = el.classList.contains('dark')
    ? 'dark'
    : el.classList.contains('light')
      ? 'light'
      : null
  if (actual && actual !== resolved.value) {
    mode.value = actual
  }
}

useMutationObserver(htmlElement, syncFromDocument, {
  attributeFilter: ['class'],
  attributes: true,
})

const iconName = computed(() => {
  switch (current.value) {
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
  switch (current.value) {
    case 'dark':
      return resolveLabel('theme.dark', 'Thème sombre (cliquer pour système)')
    case 'auto':
      return systemLabel.value
    case 'light':
    default:
      return resolveLabel('theme.light', 'Thème clair (cliquer pour sombre)')
  }
})

function cycleMode() {
  mode.value = next.value
}
</script>

<template>
  <ClientOnly>
    <UIButton
      variant="ghost"
      intent="neutral"
      :size="props.size"
      :aria-label="ariaLabel"
      :title="ariaLabel"
      :on-click="cycleMode"
    >
      <Icon :name="iconName" class="size-4" />
    </UIButton>
    <template #fallback>
      <UIButton
        variant="ghost"
        intent="neutral"
        :size="props.size"
        :aria-label="systemLabel"
        :title="systemLabel"
        disabled
      >
        <Icon name="tabler:device-desktop" class="size-4" />
      </UIButton>
    </template>
  </ClientOnly>
</template>
