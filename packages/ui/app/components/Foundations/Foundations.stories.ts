import { expect, userEvent, waitFor } from 'storybook/test'

import { createGalleryStory } from '~/utils/storybook'

import ContrastAuditGallery from '../../../../../apps/storybook/stories/gallery/Foundations/ContrastAuditGallery.vue'
import PaletteGallery from '../../../../../apps/storybook/stories/gallery/Foundations/PaletteGallery.vue'
import RoleIndexGallery from '../../../../../apps/storybook/stories/gallery/Foundations/RoleIndexGallery.vue'
import SurfaceGallery from '../../../../../apps/storybook/stories/gallery/Foundations/SurfaceGallery.vue'
import TypographyGallery from '../../../../../apps/storybook/stories/gallery/Foundations/TypographyGallery.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

/**
 * Browsable reference for the design tokens.
 *
 * Values come from `scripts/tokens.config.ts` via `scripts/gen-tokens.ts`; the contrast
 * floors these palettes satisfy are asserted in `test/tokens/contrast.test.ts` and measured
 * live in `Contrast`. Use the theme toolbar to compare light and dark — the dark role
 * mapping is not a mirror; `RoleIndex` lists which roles read each stop per theme.
 */
const meta = {
  component: PaletteGallery,
  parameters: {
    controls: { disable: true },
  },
  tags: ['autodocs'],
  title: 'Foundations/Tokens',
} satisfies Meta<typeof PaletteGallery>

export default meta

/** Surfaces, role tokens per family, and the raw stop scale. */
export const Palette = createGalleryStory<typeof meta>(PaletteGallery)

/** The `txt-*` ramp plus the monospace register. */
export const Typography = createGalleryStory<typeof meta>(TypographyGallery)

/** Radius, elevation, motion, the paper decorations and spacing. */
export const Surfaces: StoryObj<typeof meta> = {
  ...createGalleryStory<typeof meta>(SurfaceGallery),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button')
    if (!button) throw new Error('Surface gallery action button not found')

    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(button).toHaveTextContent('Réinitialiser')
  },
}

/** Live WCAG audit per role family, re-measured when the theme changes. */
export const Contrast: StoryObj<typeof meta> = {
  ...createGalleryStory<typeof meta>(ContrastAuditGallery),
  play: async ({ canvasElement }) => {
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

    const rows = () => Array.from(canvasElement.querySelectorAll<HTMLTableRowElement>('tbody tr'))
    const buttonFor = (name: string) =>
      Array.from(canvasElement.querySelectorAll<HTMLButtonElement>('button')).find(
        (button) => button.textContent?.trim() === name,
      )

    const measureFamily = async (name: string, theme: 'light' | 'dark') => {
      const button = buttonFor(name)
      if (!button) throw new Error(`Contrast family button "${name}" not found`)

      await userEvent.click(button)
      await waitFor(() =>
        expect(canvasElement.textContent).toContain(`Contraste mesuré · ${name} · ${theme}`),
      )
      await waitFor(() => {
        expect(canvasElement.textContent).toContain('Tous les seuils respectés')
        expect(canvasElement.textContent).not.toMatch(/\d+ échec/)
      })
      await waitFor(() => expect(rows()).toHaveLength(28))

      const measured = rows().map((row) => {
        const cells = row.querySelectorAll('td')
        return {
          floor: Number(cells[3]?.textContent?.trim()),
          note: cells[4]?.textContent?.trim(),
          pair: row.dataset.pair ?? '',
          ratio: Number(cells[2]?.textContent?.trim().replace(':1', '')),
          ratioText: cells[2]?.textContent?.trim() ?? '',
        }
      })

      for (const row of measured) {
        expect(row.ratioText).toMatch(/^\d+\.\d{2}:1$/)
        expect(row.ratio).toBeGreaterThanOrEqual(row.floor)
        expect(row.note).not.toBe('fail')
      }

      return measured.find((row) => row.pair === 'text on bg')!.ratio
    }

    const lightRatios = new Map<string, number>()
    for (const name of FAMILIES) lightRatios.set(name, await measureFamily(name, 'light'))

    const root = document.documentElement
    const previousClass = root.className
    try {
      root.classList.remove('light')
      root.classList.add('dark')
      for (const name of FAMILIES) {
        const darkRatio = await measureFamily(name, 'dark')
        expect(darkRatio).not.toBe(lightRatios.get(name))
      }
    } finally {
      root.className = previousClass
    }
  },
}

/** Role tokens reading each palette stop, refreshed when the theme changes. */
export const RoleIndex: StoryObj<typeof meta> = {
  ...createGalleryStory<typeof meta>(RoleIndexGallery),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>(
      'button[aria-label="primary 900"]',
    )
    if (!trigger) throw new Error('Role index swatch for primary 900 not found')

    await userEvent.hover(trigger)
    await waitFor(() => expect(document.body.textContent).toContain('primary · 900 · light'))
    await expect(document.body.textContent).toContain('on-fill-subtle')

    const root = document.documentElement
    const previousClass = root.className
    try {
      root.classList.remove('light')
      root.classList.add('dark')
      await waitFor(() => expect(document.body.textContent).toContain('primary · 900 · dark'))
      await expect(document.body.textContent).toContain('surface-subtle')
      await expect(document.body.textContent).not.toContain('on-fill-subtle')
    } finally {
      root.className = previousClass
      await userEvent.unhover(trigger)
    }
  },
}
