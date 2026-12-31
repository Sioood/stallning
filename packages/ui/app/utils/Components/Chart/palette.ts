/**
 * Shared Chart colour resolution.
 *
 * Chart components expose eight `--vis-colorN` slots on their root (see `chartPaletteCVA`).
 * Every series color goes through `chartSeriesColor` so indices beyond the eighth cycle
 * instead of falling back to an undefined CSS variable (black segment / transparent swatch),
 * and standalone consumers (e.g. `UIChartLegend` outside a chart root, tooltips portaled to
 * `document.body`) get a concrete, theme-aware DS token fallback.
 */

export const CHART_PALETTE_SIZE = 8

/**
 * Theme-aware DS tokens used when `--vis-colorN` is not defined by an ancestor.
 * `--color-{hue}-icon` resolves to stop 700 in light and stop 300 in dark, both ≥ 3:1
 * against the card surface; the eighth slot mixes blue and green for an extra hue.
 */
const CHART_PALETTE_FALLBACK_TOKENS = [
  'var(--color-blue-icon)',
  'var(--color-red-icon)',
  'var(--color-green-icon)',
  'var(--color-purple-icon)',
  'var(--color-yellow-icon)',
  'var(--color-pink-icon)',
  'var(--color-orange-icon)',
  'color-mix(in oklab, var(--color-blue-icon) 55%, var(--color-green-icon))',
] as const

export function chartPaletteSlot(index: number): number {
  const size = CHART_PALETTE_SIZE
  return ((Math.trunc(index) % size) + size) % size
}

export function chartPaletteFallback(index: number): string {
  return CHART_PALETTE_FALLBACK_TOKENS[chartPaletteSlot(index)]!
}

const VIS_COLOR_TOKEN_PATTERN = /^var\(--vis-color(\d+)\)$/u

/**
 * Resolves a series color with a concrete DS fallback.
 *
 * - explicit color (including `var(--vis-colorN)`) is kept, with the DS fallback appended
 *   to palette tokens so it still renders when no chart root defines the variables;
 * - missing color picks the palette slot for `index`, cycling every `CHART_PALETTE_SIZE`.
 */
export function chartSeriesColor(index: number, color?: string): string {
  if (color) {
    const match = VIS_COLOR_TOKEN_PATTERN.exec(color.trim())
    if (!match) {
      return color
    }
    const slot = chartPaletteSlot(Number(match[1]))
    return `var(--vis-color${slot}, ${chartPaletteFallback(slot)})`
  }
  const slot = chartPaletteSlot(index)
  return `var(--vis-color${slot}, ${chartPaletteFallback(slot)})`
}
