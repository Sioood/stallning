import type { ComponentSize } from './contextBase'

export const controlHeightBySize = {
  lg: 'min-h-12',
  md: 'min-h-10',
  sm: 'min-h-8',
} as const satisfies Record<NonNullable<ComponentSize>, string>
