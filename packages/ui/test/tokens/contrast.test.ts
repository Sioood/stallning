/**
 * Contrast floors for the generated colour system.
 *
 * These assertions are the reason the palette can be re-tuned safely: any value or
 * role-mapping edit that pushes a text/surface pair below its WCAG floor fails here
 * instead of shipping. The previous palette violated two of them — `text-muted` sat at
 * 3.45:1 on the light canvas (placeholders) and `border` at 1.48:1.
 */

import { describe, expect, it } from 'vitest'

import { buttonCVA, toggleCVA } from '../../app/utils/Components/Button/variants'
import { contrastRatio } from '../../scripts/color.ts'
import { resolvePalettes, resolveRoles, ROLE_FAMILIES } from '../../scripts/palette.ts'
import {
  PALETTES,
  PRIMARY_OVERRIDES,
  ROLE_MAP,
  YELLOW_OVERRIDES,
  type Stop,
} from '../../scripts/tokens.config.ts'

const THEMES = ['light', 'dark'] as const

/** Every surface a component may place text on, per theme. */
const SURFACE_ROLES = ['bg', 'bg-subtle', 'surface', 'surface-subtle'] as const

/**
 * WCAG floors. 4.5 = AA body text, 3.0 = AA non-text UI (1.4.11), 7.0 = AAA.
 *
 * `border-subtle` is deliberately absent: it is the decorative hairline that separates
 * panels and menu items (Langfuse's equivalent sits near 1.3:1), not a boundary needed
 * to identify a control. Components that need an identifiable control edge use `border`,
 * which is held to 3.0 here.
 */
const TEXT_FLOORS = {
  text: 7,
  'text-subtle': 4.5,
  'text-muted': 4.5,
  icon: 3,
  'icon-subtle': 3,
  border: 3,
} as const

/** Foreground/background pairs that must hold regardless of the surface underneath. */
const PAIR_FLOORS = [
  { background: 'bg', floor: 1.14, foreground: 'border-subtle' },
  { background: 'fill', floor: 4.5, foreground: 'on-fill' },
  { background: 'fill-subtle', floor: 4.5, foreground: 'on-fill-subtle' },
  { background: 'surface-inverse', floor: 4.5, foreground: 'text-inverse' },
] as const

const families = ROLE_FAMILIES.map((entry) => entry.name)

it('keeps the neutral palette achromatic', () => {
  for (const color of Object.values(resolvePalettes().gray)) {
    expect(color.sat).toBe(0)
  }
})

describe.each(THEMES)('%s configurable accents', (theme) => {
  const palettes = resolvePalettes()

  it.each(Object.keys(PALETTES) as Array<keyof typeof PALETTES>)(
    '%s supports primary and secondary contrast',
    (family) => {
      const palette = palettes[family]
      for (const intent of ['primary', 'secondary'] as const) {
        const overrides =
          intent === 'primary'
            ? PRIMARY_OVERRIDES[theme]
            : family === 'yellow'
              ? YELLOW_OVERRIDES[theme]
              : {}
        const roles = { ...ROLE_MAP[theme], ...overrides }
        for (const [role, floor] of Object.entries(TEXT_FLOORS)) {
          for (const surface of SURFACE_ROLES) {
            expect(
              contrastRatio(palette[roles[role as keyof typeof roles]], palette[roles[surface]]),
              `${intent} ${family} ${role} on ${surface}`,
            ).toBeGreaterThanOrEqual(floor)
          }
        }
        for (const { background, floor, foreground } of PAIR_FLOORS) {
          expect(
            contrastRatio(
              palette[roles[foreground as keyof typeof roles]],
              palette[roles[background as keyof typeof roles]],
            ),
            `${intent} ${family} ${foreground} on ${background}`,
          ).toBeGreaterThanOrEqual(floor)
        }
      }
    },
  )
})

describe.each(THEMES)('%s button interaction contrast', (theme) => {
  const palettes = resolvePalettes()
  const neutralRoles = ROLE_MAP[theme]
  const intents = [
    'primary',
    'secondary',
    'accent',
    'neutral',
    'info',
    'warning',
    'error',
    'success',
  ] as const
  const variants = ['default', 'subtle', 'ghost'] as const
  const states = ['rest', 'hover', 'active'] as const

  it.each(Object.keys(PALETTES) as Array<keyof typeof PALETTES>)(
    '%s palette keeps the actual button classes readable',
    (family) => {
      const palette = palettes[family]
      for (const intent of intents) {
        const overrides =
          intent === 'primary'
            ? PRIMARY_OVERRIDES[theme]
            : family === 'yellow'
              ? YELLOW_OVERRIDES[theme]
              : {}
        const roles: Record<string, Stop> = { ...ROLE_MAP[theme], ...overrides }
        for (const variant of variants) {
          const classes = buttonCVA({ intent, size: 'md', variant }).split(' ')
          for (const state of states) {
            const roleFromClass = (kind: 'text' | 'bg') => {
              const prefixes =
                state === 'active'
                  ? ['active:', 'hover:', '']
                  : state === 'hover'
                    ? ['hover:', '']
                    : ['']
              for (const prefix of prefixes) {
                const match = classes.find((entry) =>
                  entry.startsWith(`${prefix}${kind}-${intent}-`),
                )
                if (match) return match.slice(`${prefix}${kind}-${intent}-`.length)
              }
              return undefined
            }
            const foreground = roleFromClass('text')
            const background = roleFromClass('bg')
            expect(foreground, `${intent} ${variant} ${state} foreground`).toBeDefined()
            const foregroundStop = roles[foreground!]
            expect(foregroundStop, `${intent} ${variant} ${state} foreground token`).toBeDefined()
            const backgrounds = background
              ? [palette[roles[background]!]]
              : SURFACE_ROLES.map((surface) => palettes.gray[neutralRoles[surface]])
            for (const color of backgrounds) {
              expect(
                contrastRatio(palette[foregroundStop!], color),
                `${theme} ${family} ${intent} ${variant} ${state} ${foreground} on ${background ?? 'neutral surface'}`,
              ).toBeGreaterThanOrEqual(4.5)
            }
          }
        }
      }
    },
  )
})

describe.each(THEMES)('%s primary subtle button boundary', (theme) => {
  const palettes = resolvePalettes()
  const neutralRoles = ROLE_MAP[theme]
  const roles: Record<string, Stop> = { ...ROLE_MAP[theme], ...PRIMARY_OVERRIDES[theme] }
  const classes = buttonCVA({ intent: 'primary', size: 'md', variant: 'subtle' }).split(' ')

  it.each(Object.keys(PALETTES) as Array<keyof typeof PALETTES>)(
    '%s palette identifies the control against its fill and adjacent surfaces',
    (family) => {
      const palette = palettes[family]
      for (const state of ['rest', 'hover', 'active'] as const) {
        const prefixes =
          state === 'active' ? ['active:', 'hover:', ''] : state === 'hover' ? ['hover:', ''] : ['']
        const roleFromClass = (kind: 'border' | 'bg') => {
          for (const prefix of prefixes) {
            const start = `${prefix}${kind}-primary-`
            const match = classes.find((entry) => entry.startsWith(start))
            if (match) return match.slice(start.length)
          }
          return undefined
        }
        const border = roleFromClass('border')
        const fill = roleFromClass('bg')
        expect(border, `${family} ${state} boundary`).toBeDefined()
        expect(fill, `${family} ${state} fill`).toBeDefined()
        const borderStop = roles[border!]
        const fillStop = roles[fill!]
        expect(borderStop, `${family} ${state} boundary token`).toBeDefined()
        expect(fillStop, `${family} ${state} fill token`).toBeDefined()
        const boundary = palette[borderStop!]
        const neighbours = [
          palette[fillStop!],
          ...SURFACE_ROLES.map((surface) => palettes.gray[neutralRoles[surface]]),
        ]
        for (const neighbour of neighbours) {
          expect(
            contrastRatio(boundary, neighbour),
            `${theme} ${family} ${state} boundary ${border} on fill ${fill} or adjacent surface`,
          ).toBeGreaterThanOrEqual(3)
        }
      }
    },
  )
})

describe.each(THEMES)('%s selected toggle contrast', (theme) => {
  const palettes = resolvePalettes()
  const intents = [
    'primary',
    'secondary',
    'accent',
    'neutral',
    'info',
    'warning',
    'error',
    'success',
  ] as const
  const variants = ['default', 'subtle', 'ghost'] as const

  it.each(Object.keys(PALETTES) as Array<keyof typeof PALETTES>)(
    '%s palette keeps selected foreground readable on its actual background',
    (family) => {
      const palette = palettes[family]
      for (const intent of intents) {
        const overrides =
          intent === 'primary'
            ? PRIMARY_OVERRIDES[theme]
            : family === 'yellow'
              ? YELLOW_OVERRIDES[theme]
              : {}
        const roles: Record<string, Stop> = { ...ROLE_MAP[theme], ...overrides }
        for (const variant of variants) {
          const classes = toggleCVA({ intent, variant }).split(' ')
          const textPrefix = `data-[state=on]:text-${intent}-`
          const bgPrefix = `data-[state=on]:bg-${intent}-`
          const foreground = classes
            .find((entry) => entry.startsWith(textPrefix))
            ?.slice(textPrefix.length)
          const background = classes
            .find((entry) => entry.startsWith(bgPrefix))
            ?.slice(bgPrefix.length)
          expect(foreground, `${intent} ${variant} foreground`).toBeDefined()
          expect(background, `${intent} ${variant} background`).toBeDefined()
          expect(
            contrastRatio(palette[roles[foreground!]!], palette[roles[background!]!]),
            `${theme} ${family} ${intent} ${variant} selected ${foreground} on ${background}`,
          ).toBeGreaterThanOrEqual(4.5)
        }
      }
    },
  )
})

describe.each(THEMES)('%s theme', (theme) => {
  const roles = resolveRoles(theme)

  describe.each(families)('%s', (family) => {
    it.each(Object.entries(TEXT_FLOORS))('%s clears its floor on every surface', (role, floor) => {
      for (const surface of SURFACE_ROLES) {
        const ratio = contrastRatio(roles[family]![role]!.value, roles[family]![surface]!.value)
        expect(
          ratio,
          `${family}-${role} (stop ${roles[family]![role]!.stop}) on ${family}-${surface} (stop ${roles[family]![surface]!.stop}) = ${ratio.toFixed(2)}:1`,
        ).toBeGreaterThanOrEqual(floor)
      }
    })

    it.each(PAIR_FLOORS)(
      '$foreground on $background clears $floor',
      ({ background, floor, foreground }) => {
        const ratio = contrastRatio(
          roles[family]![foreground]!.value,
          roles[family]![background]!.value,
        )
        expect(
          ratio,
          `${family}-${foreground} on ${family}-${background} = ${ratio.toFixed(2)}:1`,
        ).toBeGreaterThanOrEqual(floor)
      },
    )
  })
})
