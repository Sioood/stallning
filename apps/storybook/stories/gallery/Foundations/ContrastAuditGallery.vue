<script setup lang="ts">
import { contrastRatio, gradeRatio, resolveToken } from '~ui/app/components/Foundations/contrast'
import { useDocumentTheme } from '~ui/app/components/Foundations/useDocumentTheme'

/**
 * Live WCAG audit of the role tokens, measured from the rendered theme.
 *
 * Row floors mirror `packages/ui/test/tokens/contrast.test.ts` (`TEXT_FLOORS` crossed with
 * `SURFACE_ROLES` plus `PAIR_FLOORS`), so this guide and the test suite cannot disagree.
 */

const FAMILIES = [
  'primary',
  'secondary',
  'accent',
  'neutral',
  'info',
  'success',
  'warning',
  'error',
  'blue',
  'gray',
  'green',
  'orange',
  'pink',
  'purple',
  'red',
  'yellow',
] as const

const SURFACES = ['bg', 'bg-subtle', 'surface', 'surface-subtle'] as const

const TEXT_ROLES = [
  { floor: 7, label: 'Body text', role: 'text' },
  { floor: 4.5, label: 'Secondary text', role: 'text-subtle' },
  { floor: 4.5, label: 'Placeholder / meta', role: 'text-muted' },
  { floor: 3, label: 'Icon', role: 'icon' },
  { floor: 3, label: 'Subtle icon', role: 'icon-subtle' },
  { floor: 3, label: 'Control border', role: 'border' },
] as const

const PAIR_FLOORS = [
  { background: 'bg', floor: 1.14, foreground: 'border-subtle', label: 'Decorative hairline' },
  { background: 'fill', floor: 4.5, foreground: 'on-fill', label: 'Text on fill' },
  {
    background: 'fill-subtle',
    floor: 4.5,
    foreground: 'on-fill-subtle',
    label: 'Text on subtle fill',
  },
  {
    background: 'surface-inverse',
    floor: 4.5,
    foreground: 'text-inverse',
    label: 'Text on inverse surface',
  },
] as const

const ROWS = [
  ...TEXT_ROLES.flatMap(({ floor, label, role }) =>
    SURFACES.map((surface) => ({
      background: surface,
      floor,
      foreground: role,
      label,
      pair: `${role} on ${surface}`,
    })),
  ),
  ...PAIR_FLOORS.map(({ background, floor, foreground, label }) => ({
    background,
    floor,
    foreground,
    label,
    pair: `${foreground} on ${background}`,
  })),
]

const family = ref<(typeof FAMILIES)[number]>('primary')
const theme = useDocumentTheme()

const results = ref<
  {
    floor: number
    grade: string
    label: string
    pair: string
    passes: boolean
    ratio: number
  }[]
>([])

function measure() {
  results.value = ROWS.flatMap((row) => {
    const fg = resolveToken(`--color-${family.value}-${row.foreground}`)
    const bg = resolveToken(`--color-${family.value}-${row.background}`)
    if (!fg || !bg) return []

    const ratio = contrastRatio(fg, bg)
    return [
      {
        floor: row.floor,
        grade: gradeRatio(ratio),
        label: row.label,
        pair: row.pair,
        passes: ratio >= row.floor,
        ratio,
      },
    ]
  })
}

onMounted(measure)
watch(family, measure)
watch(theme, measure)

const failing = computed(() => results.value.filter((row) => !row.passes).length)
</script>

<template>
  <div class="flex flex-col gap-4 p-6">
    <div class="flex flex-wrap gap-2">
      <UIButton
        v-for="name in FAMILIES"
        :key="name"
        size="sm"
        :intent="family === name ? 'primary' : 'neutral'"
        :variant="family === name ? 'default' : 'subtle'"
        :text="name"
        :aria-pressed="family === name"
        @click="family = name"
      />
    </div>

    <div class="overflow-x-auto border border-neutral-border-subtle">
      <div
        class="flex items-center justify-between gap-4 border-b border-neutral-border-subtle bg-neutral-surface px-4 py-2.5"
      >
        <span class="txt-overline text-neutral-text-subtle">
          Contraste mesuré · {{ family }} · {{ theme }}
        </span>
        <UIBadge
          :intent="failing === 0 ? 'success' : 'error'"
          size="sm"
          :label="failing === 0 ? 'Tous les seuils respectés' : `${failing} échec(s)`"
        />
      </div>

      <table class="w-full">
        <caption class="sr-only">
          Ratios de contraste WCAG mesurés pour la famille
          {{
            family
          }}
          en thème
          {{
            theme
          }}
        </caption>
        <thead>
          <tr>
            <th scope="col" class="txt-overline px-4 py-2 text-left text-neutral-text-muted">
              Paire
            </th>
            <th scope="col" class="txt-overline px-4 py-2 text-left text-neutral-text-muted">
              Tokens
            </th>
            <th scope="col" class="txt-overline px-4 py-2 text-right text-neutral-text-muted">
              Ratio
            </th>
            <th scope="col" class="txt-overline px-4 py-2 text-right text-neutral-text-muted">
              Seuil
            </th>
            <th scope="col" class="txt-overline px-4 py-2 text-right text-neutral-text-muted">
              Note
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in results"
            :key="row.pair"
            :data-pair="row.pair"
            class="border-t border-neutral-border-subtle"
          >
            <td class="txt-label px-4 py-2.5 text-neutral-text">{{ row.label }}</td>
            <td class="txt-mono-caption px-4 py-2.5 text-neutral-text-muted">{{ row.pair }}</td>
            <td class="txt-numeric txt-caption px-4 py-2.5 text-right text-neutral-text">
              {{ row.ratio.toFixed(2) }}:1
            </td>
            <td class="txt-numeric txt-caption px-4 py-2.5 text-right text-neutral-text-muted">
              {{ row.floor.toFixed(2) }}
            </td>
            <td class="px-4 py-2.5 text-right">
              <UIBadge
                :intent="row.passes ? 'success' : 'error'"
                size="sm"
                variant="subtle"
                :label="row.passes ? (row.floor < 3 ? 'ok' : row.grade) : 'fail'"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
