import { cva } from 'class-variance-authority'

import type { CarouselIntent, CarouselSize } from './context'

export const carouselRootCVA = cva(
  'relative flex w-full flex-col gap-4 data-[orientation=vertical]:flex-row',
  {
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
      } satisfies Record<CarouselIntent, string>,
      size: {
        lg: 'gap-5',
        md: 'gap-4',
        sm: 'gap-3',
      } satisfies Record<CarouselSize, string>,
    },
  },
)

export const carouselControlCVA = cva('flex items-center gap-2', {
  defaultVariants: {
    orientation: 'horizontal',
  },
  variants: {
    orientation: {
      horizontal: 'flex-row justify-between',
      vertical: 'flex-col justify-between',
    },
  },
})

export const carouselItemGroupCVA = cva(
  [
    'min-w-0 w-full overflow-x-auto overflow-y-hidden',
    'scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]',
    '[&::-webkit-scrollbar]:hidden',
    'data-[orientation=vertical]:overflow-x-hidden data-[orientation=vertical]:overflow-y-auto',
  ].join(' '),
)

export const carouselItemCVA = cva('max-w-full min-w-0', {
  variants: {
    size: {
      lg: '',
      md: '',
      sm: '',
    } satisfies Record<CarouselSize, string>,
  },
})

export const carouselViewportCVA = cva('group/viewport relative w-full overflow-hidden')

/** Overlay / inline nav buttons — override Button `h-full` so triggers stay compact. */
export const carouselTriggerButtonCVA = cva('h-auto shrink-0 shadow-sm backdrop-blur-sm')

export const carouselOverlayTriggerCVA = cva(
  [
    'absolute z-10 opacity-0 transition-opacity motion-reduce:transition-none!',
    'group-hover/viewport:opacity-100 group-focus-within/viewport:opacity-100',
    'focus-visible:opacity-100',
  ].join(' '),
  {
    compoundVariants: [
      {
        class: 'top-1/2 left-2 -translate-y-1/2',
        orientation: 'horizontal',
        position: 'prev',
      },
      {
        class: 'top-1/2 right-2 -translate-y-1/2',
        orientation: 'horizontal',
        position: 'next',
      },
      {
        class: 'top-2 left-1/2 -translate-x-1/2',
        orientation: 'vertical',
        position: 'prev',
      },
      {
        class: 'bottom-2 left-1/2 -translate-x-1/2',
        orientation: 'vertical',
        position: 'next',
      },
    ],
    defaultVariants: {
      orientation: 'horizontal',
      position: 'prev',
    },
    variants: {
      orientation: {
        horizontal: '',
        vertical: '',
      },
      position: {
        next: '',
        prev: '',
      },
    },
  },
)

export const carouselIndicatorGroupCVA = cva('flex items-center', {
  defaultVariants: {
    orientation: 'horizontal',
    variant: 'dot',
  },
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
    variant: {
      dot: 'justify-center gap-2',
      // justify-start: centered flex + overflow-x clips the first/last thumbnails at scroll edges.
      thumbnail: 'w-full justify-start gap-2 overflow-hidden',
    },
  },
})

/**
 * 24px hit area (`size-6`) with a centered 10px visual dot painted by `::before`.
 * The outer button satisfies WCAG 2.2 target-size without enlarging the dot.
 */
export const carouselDotIndicatorCVA = cva(
  [
    'inline-flex size-6 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 transition-colors',
    "before:block before:size-2.5 before:rounded-full before:transition-colors before:content-['']",
    'data-[current]:before:ring focus-visible:focus-ring motion-reduce:transition-none! motion-reduce:before:transition-none!',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ].join(' '),
  {
    defaultVariants: {
      intent: 'primary',
    },
    variants: {
      intent: {
        accent:
          'before:bg-accent-fill-subtle data-[current]:before:bg-accent-fill data-[current]:before:ring-accent-border',
        neutral:
          'before:bg-neutral-fill-subtle data-[current]:before:bg-neutral-fill data-[current]:before:ring-neutral-border',
        primary:
          'before:bg-primary-fill-subtle data-[current]:before:bg-primary-fill data-[current]:before:ring-primary-border',
        secondary:
          'before:bg-secondary-fill-subtle data-[current]:before:bg-secondary-fill data-[current]:before:ring-secondary-border',
      } satisfies Record<CarouselIntent, string>,
    },
  },
)

export const carouselThumbnailIndicatorCVA = cva(
  [
    'block aspect-video min-h-0 min-w-0 flex-1 basis-0 cursor-pointer overflow-hidden',
    'border-2 border-transparent p-0 opacity-60 transition-[opacity,border-color] motion-reduce:transition-none!',
    'focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-50',
    'data-[current]:opacity-100 data-[current]:ring',
  ].join(' '),
  {
    defaultVariants: {
      intent: 'primary',
      size: 'md',
    },
    variants: {
      intent: {
        accent: 'data-[current]:ring-accent-border',
        neutral: 'data-[current]:ring-neutral-border',
        primary: 'data-[current]:ring-primary-border',
        secondary: 'data-[current]:ring-secondary-border',
      } satisfies Record<CarouselIntent, string>,
      size: {
        lg: 'max-h-28',
        md: 'max-h-24',
        sm: 'max-h-20',
      } satisfies Record<CarouselSize, string>,
    },
  },
)

export const carouselProgressTextCVA = cva('txt-label font-medium tabular-nums', {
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
    } satisfies Record<CarouselIntent, string>,
    size: {
      lg: 'txt-base',
      md: 'txt-label',
      sm: 'txt-caption',
    } satisfies Record<CarouselSize, string>,
  },
})
