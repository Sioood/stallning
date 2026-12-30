import { onMounted, onUnmounted, ref } from 'vue'

export type DocumentTheme = 'light' | 'dark'

function readDocumentTheme(): DocumentTheme {
  if (typeof document === 'undefined') return 'light'
  const { classList } = document.documentElement
  if (classList.contains('dark')) return 'dark'
  if (classList.contains('light')) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Tracks the theme applied to `<html>` — the class set by Storybook's toolbar, VueUse's
 * colour mode, or the system preference when no class is forced.
 */
export function useDocumentTheme() {
  const theme = ref<DocumentTheme>('light')

  onMounted(() => {
    const sync = () => {
      theme.value = readDocumentTheme()
    }
    sync()

    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributeFilter: ['class'], attributes: true })

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', sync)

    onUnmounted(() => {
      observer.disconnect()
      media.removeEventListener('change', sync)
    })
  })

  return theme
}
