import { cva } from 'class-variance-authority'

import type { RatingIntent, RatingSize } from './context'

export const ratingRootCVA = cva('flex flex-col gap-1.5', {
  defaultVariants: {
    intent: 'primary',
  },
  variants: {
    intent: {
      accent: 'text-accent-text',
      neutral: 'text-neutral-text',
      primary: 'text-primary-text',
      secondary: 'text-secondary-text',
    } satisfies Record<RatingIntent, string>,
  },
})

export const ratingLabelCVA = cva('select-none data-[disabled]:opacity-50', {
  defaultVariants: {
    intent: 'primary',
    size: 'md',
  },
  variants: {
    intent: {
      accent: 'text-accent-text',
      neutral: 'text-neutral-text',
      primary: 'text-primary-text',
      secondary: 'text-secondary-text',
    } satisfies Record<RatingIntent, string>,
    size: {
      lg: 'txt-h6',
      md: 'txt-label',
      sm: 'txt-caption',
    } satisfies Record<RatingSize, string>,
  },
})

/**
 * Item padding doubles as hit area: every rating target is at least 24×24
 * (sm star 16 + p-1, md star 20 + p-0.5, lg star 24), so the gap shrinks to
 * keep the visual star rhythm intact.
 */
export const ratingControlCVA = cva(
  'inline-flex items-center data-[readonly]:pointer-events-none data-[readonly]:cursor-default',
  {
    defaultVariants: {
      size: 'md',
    },
    variants: {
      size: {
        lg: 'gap-1.5',
        md: 'gap-0',
        sm: 'gap-0',
      } satisfies Record<RatingSize, string>,
    },
  },
)

/**
 * Focus uses the shared `focus-ring` utility rather than a per-intent ring: a focus
 * indicator is a system affordance and is easier to learn when it looks the same
 * everywhere. Intent and size are expressed on `ratingStarIconCVA`.
 */
export const ratingItemCVA = cva(
  'inline-flex shrink-0 items-center justify-center outline-none not-data-[disabled]:cursor-pointer focus-visible:focus-ring data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:grayscale data-[readonly]:not-data-[disabled]:cursor-default data-[readonly]:not-data-[disabled]:opacity-80',
  {
    defaultVariants: {
      size: 'md',
    },
    variants: {
      size: {
        lg: '',
        md: 'p-0.5',
        sm: 'p-1',
      } satisfies Record<RatingSize, string>,
    },
  },
)

export const ratingStarIconCVA = cva('shrink-0', {
  compoundVariants: [
    {
      class: 'text-neutral-text-subtle',
      intent: 'neutral',
      state: 'empty',
    },
    {
      class: 'text-primary-text-subtle',
      intent: 'primary',
      state: 'empty',
    },
    {
      class: 'text-secondary-text-subtle',
      intent: 'secondary',
      state: 'empty',
    },
    {
      class: 'text-accent-text-subtle',
      intent: 'accent',
      state: 'empty',
    },
    {
      class: 'text-neutral-fill',
      intent: 'neutral',
      state: 'half',
    },
    {
      class: 'text-primary-fill',
      intent: 'primary',
      state: 'half',
    },
    {
      class: 'text-secondary-fill',
      intent: 'secondary',
      state: 'half',
    },
    {
      class: 'text-accent-fill',
      intent: 'accent',
      state: 'half',
    },
    {
      class: 'text-neutral-fill',
      intent: 'neutral',
      state: 'full',
    },
    {
      class: 'text-primary-fill',
      intent: 'primary',
      state: 'full',
    },
    {
      class: 'text-secondary-fill',
      intent: 'secondary',
      state: 'full',
    },
    {
      class: 'text-accent-fill',
      intent: 'accent',
      state: 'full',
    },
    {
      class: 'text-error-text-subtle',
      invalid: true,
      state: 'empty',
    },
    {
      class: 'text-error-fill',
      invalid: true,
      state: 'half',
    },
    {
      class: 'text-error-fill',
      invalid: true,
      state: 'full',
    },
  ],
  defaultVariants: {
    intent: 'primary',
    invalid: false,
    size: 'md',
    state: 'empty',
  },
  variants: {
    intent: {
      accent: '',
      neutral: '',
      primary: '',
      secondary: '',
    } satisfies Record<RatingIntent, string>,
    invalid: {
      false: '',
      true: '',
    } satisfies Record<'false' | 'true', string>,
    size: {
      lg: 'size-6',
      md: 'size-5',
      sm: 'size-4',
    } satisfies Record<RatingSize, string>,
    state: {
      empty: '',
      full: '',
      half: '',
    } satisfies Record<'empty' | 'full' | 'half', string>,
  },
})

export const ratingValueTextCVA = cva('txt-numeric', {
  defaultVariants: {
    intent: 'primary',
    size: 'md',
  },
  variants: {
    intent: {
      accent: 'text-accent-text-subtle',
      neutral: 'text-neutral-text-subtle',
      primary: 'text-primary-text-subtle',
      secondary: 'text-secondary-text-subtle',
    } satisfies Record<RatingIntent, string>,
    size: {
      lg: 'txt-base',
      md: 'txt-label',
      sm: 'txt-caption',
    } satisfies Record<RatingSize, string>,
  },
})
