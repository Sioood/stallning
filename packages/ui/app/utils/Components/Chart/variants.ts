import { cva } from 'class-variance-authority'

import { parseChartLegendPlacement } from '@/utils/Components/Chart/legend-placement'

import type {
  ChartAxisVariant,
  ChartIntent,
  ChartLegendAlign,
  ChartLegendPlacement,
  ChartLegendSide,
  ChartSize,
} from './context'

const LEGEND_SIDES = [
  'top',
  'right',
  'bottom',
  'left',
] as const satisfies readonly ChartLegendSide[]
const LEGEND_ALIGNS = ['start', 'center', 'end'] as const satisfies readonly ChartLegendAlign[]

function chartRootPlacementClass(side: ChartLegendSide, _align: ChartLegendAlign): string {
  switch (side) {
    case 'top':
      return 'flex-col'
    case 'bottom':
      return 'flex-col-reverse'
    case 'left':
      return 'flex-row items-stretch'
    case 'right':
      return 'flex-row-reverse items-stretch'
  }
}

function chartLegendPlacementClass(side: ChartLegendSide, align: ChartLegendAlign): string {
  const isVertical = side === 'left' || side === 'right'
  const direction = isVertical ? 'flex-col' : 'flex-row flex-wrap'
  if (isVertical) {
    // Cross-axis: nudge labels toward the chart (left → end, right → start in LTR).
    const crossAlign = side === 'right' ? 'items-start' : 'items-end'
    const mainAlign = (
      {
        center: 'justify-center',
        end: 'justify-end',
        start: 'justify-start',
      } as const
    )[align]
    return `flex shrink-0 max-w-[min(50%,14rem)] max-sm:max-w-[min(35%,14rem)] ${direction} gap-x-5 gap-y-2 ${crossAlign} ${mainAlign}`
  }
  const mainAlign = (
    {
      center: 'justify-center',
      end: 'justify-end',
      start: 'justify-start',
    } as const
  )[align]
  return `flex ${direction} gap-x-5 gap-y-2 ${mainAlign}`
}

function buildLegendPlacementVariants(
  classFor: (side: ChartLegendSide, align: ChartLegendAlign) => string,
): Record<ChartLegendPlacement, string> {
  const variants = {} as Record<ChartLegendPlacement, string>
  for (const side of LEGEND_SIDES) {
    variants[side] = classFor(side, 'center')
    for (const align of LEGEND_ALIGNS) {
      if (align !== 'center') {
        variants[`${side}-${align}`] = classFor(side, align)
      }
    }
  }
  return variants
}

const chartRootPlacementVariants = buildLegendPlacementVariants(chartRootPlacementClass)
const chartLegendPlacementVariants = buildLegendPlacementVariants(chartLegendPlacementClass)

/**
 * Chart data-viz palette exposed as `--vis-color0..7` on chart roots and tooltips.
 *
 * Light slots use stops 500–950 and dark slots stops 50–400 so every series clears 3:1
 * against the card surface in both themes. Multicolor uses the theme-aware `-icon` family
 * tokens (700 light / 300 dark); the eighth slot mixes blue and green for an extra hue.
 * Slots 6–7 repeat the start of each ramp so `index % 8` never resolves to an undefined token.
 */
const chartPaletteIntentClasses = {
  accent:
    '[--vis-color0:var(--color-accent-500)] [--vis-color1:var(--color-accent-600)] [--vis-color2:var(--color-accent-700)] [--vis-color3:var(--color-accent-800)] [--vis-color4:var(--color-accent-900)] [--vis-color5:var(--color-accent-950)] [--vis-color6:var(--color-accent-500)] [--vis-color7:var(--color-accent-600)] dark:[--vis-color0:var(--color-accent-50)] dark:[--vis-color1:var(--color-accent-100)] dark:[--vis-color2:var(--color-accent-200)] dark:[--vis-color3:var(--color-accent-300)] dark:[--vis-color4:var(--color-accent-400)] dark:[--vis-color5:var(--color-accent-50)] dark:[--vis-color6:var(--color-accent-100)] dark:[--vis-color7:var(--color-accent-200)]',
  multicolor:
    '[--vis-color0:var(--color-blue-icon)] [--vis-color1:var(--color-red-icon)] [--vis-color2:var(--color-green-icon)] [--vis-color3:var(--color-purple-icon)] [--vis-color4:var(--color-yellow-icon)] [--vis-color5:var(--color-pink-icon)] [--vis-color6:var(--color-orange-icon)] [--vis-color7:color-mix(in_oklab,var(--color-blue-icon)_55%,var(--color-green-icon))]',
  neutral:
    '[--vis-color0:var(--color-neutral-500)] [--vis-color1:var(--color-neutral-600)] [--vis-color2:var(--color-neutral-700)] [--vis-color3:var(--color-neutral-800)] [--vis-color4:var(--color-neutral-900)] [--vis-color5:var(--color-neutral-950)] [--vis-color6:var(--color-neutral-500)] [--vis-color7:var(--color-neutral-600)] dark:[--vis-color0:var(--color-neutral-50)] dark:[--vis-color1:var(--color-neutral-100)] dark:[--vis-color2:var(--color-neutral-200)] dark:[--vis-color3:var(--color-neutral-300)] dark:[--vis-color4:var(--color-neutral-400)] dark:[--vis-color5:var(--color-neutral-50)] dark:[--vis-color6:var(--color-neutral-100)] dark:[--vis-color7:var(--color-neutral-200)]',
  primary:
    '[--vis-color0:var(--color-primary-500)] [--vis-color1:var(--color-primary-600)] [--vis-color2:var(--color-primary-700)] [--vis-color3:var(--color-primary-800)] [--vis-color4:var(--color-primary-900)] [--vis-color5:var(--color-primary-950)] [--vis-color6:var(--color-primary-500)] [--vis-color7:var(--color-primary-600)] dark:[--vis-color0:var(--color-primary-50)] dark:[--vis-color1:var(--color-primary-100)] dark:[--vis-color2:var(--color-primary-200)] dark:[--vis-color3:var(--color-primary-300)] dark:[--vis-color4:var(--color-primary-400)] dark:[--vis-color5:var(--color-primary-50)] dark:[--vis-color6:var(--color-primary-100)] dark:[--vis-color7:var(--color-primary-200)]',
  secondary:
    '[--vis-color0:var(--color-secondary-500)] [--vis-color1:var(--color-secondary-600)] [--vis-color2:var(--color-secondary-700)] [--vis-color3:var(--color-secondary-800)] [--vis-color4:var(--color-secondary-900)] [--vis-color5:var(--color-secondary-950)] [--vis-color6:var(--color-secondary-500)] [--vis-color7:var(--color-secondary-600)] dark:[--vis-color0:var(--color-secondary-50)] dark:[--vis-color1:var(--color-secondary-100)] dark:[--vis-color2:var(--color-secondary-200)] dark:[--vis-color3:var(--color-secondary-300)] dark:[--vis-color4:var(--color-secondary-400)] dark:[--vis-color5:var(--color-secondary-50)] dark:[--vis-color6:var(--color-secondary-100)] dark:[--vis-color7:var(--color-secondary-200)]',
} satisfies Record<ChartIntent, string>

export const chartPaletteCVA = cva('', {
  variants: {
    intent: chartPaletteIntentClasses,
  },
})

export function chartPaletteClasses(chartIntent: ChartIntent): string {
  return chartPaletteCVA({ intent: chartIntent })
}

const chartTooltipCVA = cva(
  '[--vis-tooltip-border-color:var(--color-neutral-border)] [--vis-tooltip-border-radius:calc(var(--spacing)*1)] [--vis-tooltip-box-shadow:var(--shadow-lg)]',
  {
    variants: {
      intent: {
        accent:
          '[--vis-tooltip-background-color:var(--color-accent-surface)] [--vis-tooltip-text-color:var(--color-accent-text)]',
        multicolor:
          '[--vis-tooltip-background-color:var(--color-neutral-surface-inverse)] [--vis-tooltip-text-color:var(--color-neutral-text-inverse)]',
        neutral:
          '[--vis-tooltip-background-color:var(--color-neutral-surface-inverse)] [--vis-tooltip-text-color:var(--color-neutral-text-inverse)]',
        primary:
          '[--vis-tooltip-background-color:var(--color-primary-surface)] [--vis-tooltip-text-color:var(--color-primary-text)]',
        secondary:
          '[--vis-tooltip-background-color:var(--color-secondary-surface)] [--vis-tooltip-text-color:var(--color-secondary-text)]',
      } satisfies Record<ChartIntent, string>,
      size: {
        lg: 'txt-base [--vis-tooltip-padding:calc(var(--spacing)*1.5)_calc(var(--spacing)*3)]',
        md: 'txt-caption [--vis-tooltip-padding:var(--spacing)_calc(var(--spacing)*2)]',
        sm: 'txt-small [--vis-tooltip-padding:calc(var(--spacing)*0.5)_var(--spacing)]',
      } satisfies Record<ChartSize, string>,
    },
  },
)

const chartDonutCVA = cva('', {
  variants: {
    intent: {
      accent:
        '[--vis-donut-background-color:var(--color-accent-fill-subtle)] [--vis-donut-central-label-text-color:var(--color-accent-text)] [--vis-donut-central-sub-label-text-color:var(--color-accent-text-subtle)]',
      multicolor:
        '[--vis-donut-background-color:var(--color-neutral-fill-subtle)] [--vis-donut-central-label-text-color:var(--color-neutral-text)] [--vis-donut-central-sub-label-text-color:var(--color-neutral-text-subtle)]',
      neutral:
        '[--vis-donut-background-color:var(--color-neutral-fill-subtle)] [--vis-donut-central-label-text-color:var(--color-neutral-text)] [--vis-donut-central-sub-label-text-color:var(--color-neutral-text-subtle)]',
      primary:
        '[--vis-donut-background-color:var(--color-primary-fill-subtle)] [--vis-donut-central-label-text-color:var(--color-primary-text)] [--vis-donut-central-sub-label-text-color:var(--color-primary-text-subtle)]',
      secondary:
        '[--vis-donut-background-color:var(--color-secondary-fill-subtle)] [--vis-donut-central-label-text-color:var(--color-secondary-text)] [--vis-donut-central-sub-label-text-color:var(--color-secondary-text-subtle)]',
    } satisfies Record<ChartIntent, string>,
    size: {
      lg: '[--vis-donut-central-label-font-size:1.25rem] [--vis-donut-central-sub-label-font-size:0.875rem]',
      md: '[--vis-donut-central-label-font-size:1rem] [--vis-donut-central-sub-label-font-size:0.75rem]',
      sm: '[--vis-donut-central-label-font-size:0.875rem] [--vis-donut-central-sub-label-font-size:0.6875rem]',
    } satisfies Record<ChartSize, string>,
  },
})

const chartAxisCVA = cva('', {
  variants: {
    intent: {
      accent:
        '[--vis-axis-grid-color:var(--color-accent-border-subtle)] [--vis-axis-text-color:var(--color-accent-text)] [--vis-axis-tick-color:var(--color-accent-border-subtle)]',
      multicolor:
        '[--vis-axis-grid-color:var(--color-neutral-border-subtle)] [--vis-axis-text-color:var(--color-neutral-text)] [--vis-axis-tick-color:var(--color-neutral-border-subtle)]',
      neutral:
        '[--vis-axis-grid-color:var(--color-neutral-border-subtle)] [--vis-axis-text-color:var(--color-neutral-text)] [--vis-axis-tick-color:var(--color-neutral-border-subtle)]',
      primary:
        '[--vis-axis-grid-color:var(--color-primary-border-subtle)] [--vis-axis-text-color:var(--color-primary-text)] [--vis-axis-tick-color:var(--color-primary-border-subtle)]',
      secondary:
        '[--vis-axis-grid-color:var(--color-secondary-border-subtle)] [--vis-axis-text-color:var(--color-secondary-text)] [--vis-axis-tick-color:var(--color-secondary-border-subtle)]',
    } satisfies Record<ChartIntent, string>,
    variant: {
      dashed: '[--vis-axis-domain-line-dasharray:none] [--vis-axis-grid-line-dasharray:5_5]',
      default: '',
    } satisfies Record<ChartAxisVariant, string>,
  },
})

/** Layout of chart + legend wrapper from legend placement. */
const chartRootCVA = cva('flex w-full min-w-0 font-mono', {
  defaultVariants: {
    gap: 'md',
    legendPlacement: 'top',
  },
  variants: {
    gap: {
      lg: 'gap-4',
      md: 'gap-3',
      sm: 'gap-2',
    } satisfies Record<ChartSize, string>,
    intent: chartPaletteIntentClasses,
    legendPlacement: chartRootPlacementVariants,
  },
})

/** Legend item list layout from placement. */
export const chartLegendCVA = cva('', {
  defaultVariants: {
    legendPlacement: 'top',
    size: 'md',
  },
  variants: {
    legendPlacement: chartLegendPlacementVariants,
    size: {
      lg: 'txt-base',
      md: 'txt-caption',
      sm: 'txt-small',
    } satisfies Record<ChartSize, string>,
  },
})

function chartAxisThemeClasses(options: {
  intent: ChartIntent
  axisVariant?: ChartAxisVariant
}): string {
  return cn(
    chartAxisCVA({ intent: options.intent, variant: options.axisVariant ?? 'default' }),
    '[--vis-font-family:var(--font-mono)]',
  )
}

export function chartTooltipThemeClasses(options: {
  intent: ChartIntent
  size: ChartSize
}): string {
  return chartTooltipCVA({ intent: options.intent, size: options.size })
}

export function chartDonutThemeClasses(options: { intent: ChartIntent; size: ChartSize }): string {
  return cn(
    chartDonutCVA({ intent: options.intent, size: options.size }),
    chartTooltipThemeClasses(options),
    '[--vis-font-family:var(--font-mono)]',
  )
}

/** Stacked bar: axis + tooltip theme tokens. */
export function chartThemeClasses(options: {
  intent: ChartIntent
  size: ChartSize
  axisVariant?: ChartAxisVariant
}): string {
  return cn(
    chartAxisThemeClasses({ axisVariant: options.axisVariant, intent: options.intent }),
    chartTooltipThemeClasses({ intent: options.intent, size: options.size }),
  )
}

export function chartLegendPlacementClasses({
  size,
  placement = 'top-end',
  intent: chartIntent = 'multicolor',
}: {
  placement: ChartLegendPlacement
  size: ChartSize
  intent: ChartIntent
}): { root: string; legend: string } {
  const { side, align } = parseChartLegendPlacement(placement)
  const placementKey: ChartLegendPlacement = align === 'center' ? side : `${side}-${align}`
  return {
    legend: chartLegendCVA({ legendPlacement: placementKey, size }),
    root: chartRootCVA({ intent: chartIntent, legendPlacement: placementKey }),
  }
}
