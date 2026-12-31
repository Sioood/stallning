import { cva } from 'class-variance-authority'

import type { FormFieldIntent, FormFieldSize } from './context'

const checkboxControlCVA = cva(['shrink-0 overflow-hidden rounded-xs border'], {
  variants: {
    disabled: {
      false: '',
      true: '',
    } satisfies Record<'false' | 'true', string>,
    intent: {
      accent:
        'border-accent-border data-hover:border-accent-border-hover data-[disabled]:border-accent-border-subtle data-[invalid]:border-error-border data-[readonly]:not-data-[invalid]:border-accent-border-subtle data-hover:data-[readonly]:border-accent-border-subtle',
      error:
        'border-error-border data-hover:border-error-border-hover data-[disabled]:border-error-border-subtle data-[invalid]:border-error-border data-[readonly]:not-data-[invalid]:border-error-border-subtle data-hover:data-[readonly]:border-error-border-subtle',
      info: 'border-info-border data-hover:border-info-border-hover data-[disabled]:border-info-border-subtle data-[invalid]:border-error-border data-[readonly]:not-data-[invalid]:border-info-border-subtle data-hover:data-[readonly]:border-info-border-subtle',
      neutral:
        'border-neutral-border data-hover:border-neutral-border-hover data-[disabled]:border-neutral-border-subtle data-[invalid]:border-error-border data-[readonly]:not-data-[invalid]:border-neutral-border-subtle data-hover:data-[readonly]:border-neutral-border-subtle',
      primary:
        'border-primary-border data-hover:border-primary-border-hover data-[disabled]:border-primary-border-subtle data-[invalid]:border-error-border data-[readonly]:not-data-[invalid]:border-primary-border-subtle data-hover:data-[readonly]:border-primary-border-subtle',
      secondary:
        'border-secondary-border data-hover:border-secondary-border-hover data-[disabled]:border-secondary-border-subtle data-[invalid]:border-error-border data-[readonly]:not-data-[invalid]:border-secondary-border-subtle data-hover:data-[readonly]:border-secondary-border-subtle',
      success:
        'border-success-border data-hover:border-success-border-hover data-[disabled]:border-success-border-subtle data-[invalid]:border-error-border data-[readonly]:not-data-[invalid]:border-success-border-subtle data-hover:data-[readonly]:border-success-border-subtle',
      warning:
        'border-warning-border data-hover:border-warning-border-hover data-[disabled]:border-warning-border-subtle data-[invalid]:border-error-border data-[readonly]:not-data-[invalid]:border-warning-border-subtle data-hover:data-[readonly]:border-warning-border-subtle',
    } satisfies Record<FormFieldIntent, string>,
    invalid: {
      false: '',
      true: '',
    } satisfies Record<'false' | 'true', string>,
    /* Sizes align with RadioGroup controls (sm 14px / md 16px / lg 20px). */
    size: {
      lg: 'size-5',
      md: 'size-4',
      sm: 'size-3.5',
    } satisfies Record<FormFieldSize, string>,
  },
})

const checkboxIndicatorCVA = cva(['flex size-full items-center justify-center'], {
  variants: {
    disabled: {
      false: '',
      true: '',
    } satisfies Record<'false' | 'true', string>,
    intent: {
      accent:
        'bg-accent-fill-subtle text-accent-text group-data-[state=checked]:bg-accent-fill group-data-[state=checked]:text-accent-on-fill group-data-[state=indeterminate]:bg-accent-fill group-data-[state=indeterminate]:text-accent-on-fill',
      error:
        'bg-error-fill-subtle text-error-text group-data-[state=checked]:bg-error-fill group-data-[state=checked]:text-error-on-fill group-data-[state=indeterminate]:bg-error-fill group-data-[state=indeterminate]:text-error-on-fill',
      info: 'bg-info-fill-subtle text-info-text group-data-[state=checked]:bg-info-fill group-data-[state=checked]:text-info-on-fill group-data-[state=indeterminate]:bg-info-fill group-data-[state=indeterminate]:text-info-on-fill',
      neutral:
        'bg-neutral-fill-subtle text-neutral-text group-data-[state=checked]:bg-neutral-fill group-data-[state=checked]:text-neutral-on-fill group-data-[state=indeterminate]:bg-neutral-fill group-data-[state=indeterminate]:text-neutral-on-fill',
      primary:
        'bg-primary-fill-subtle text-primary-text group-data-[state=checked]:bg-primary-fill group-data-[state=checked]:text-primary-on-fill group-data-[state=indeterminate]:bg-primary-fill group-data-[state=indeterminate]:text-primary-on-fill',
      secondary:
        'bg-secondary-fill-subtle text-secondary-text group-data-[state=checked]:bg-secondary-fill group-data-[state=checked]:text-secondary-on-fill group-data-[state=indeterminate]:bg-secondary-fill group-data-[state=indeterminate]:text-secondary-on-fill',
      success:
        'bg-success-fill-subtle text-success-text group-data-[state=checked]:bg-success-fill group-data-[state=checked]:text-success-on-fill group-data-[state=indeterminate]:bg-success-fill group-data-[state=indeterminate]:text-success-on-fill',
      warning:
        'bg-warning-fill-subtle text-warning-text group-data-[state=checked]:bg-warning-fill group-data-[state=checked]:text-warning-on-fill group-data-[state=indeterminate]:bg-warning-fill group-data-[state=indeterminate]:text-warning-on-fill',
    } satisfies Record<FormFieldIntent, string>,
    invalid: {
      false: '',
      true: '',
    } satisfies Record<'false' | 'true', string>,
    size: {
      lg: '',
      md: '',
      sm: '',
    } satisfies Record<FormFieldSize, string>,
  },
})

export { checkboxControlCVA, checkboxIndicatorCVA }

/** Combined control surface for TreeView `NodeCheckbox` (single element, `data-[state=*]`). */
export const treeNodeCheckboxCVA = cva(
  [
    'inline-flex size-4 shrink-0 items-center justify-center border',
    'border-primary-border bg-primary-fill-subtle text-primary-text disabled:pointer-events-none disabled:opacity-40',
    'data-hover:border-primary-border-hover',
    'data-[state=checked]:border-primary-fill data-[state=checked]:bg-primary-fill data-[state=checked]:text-primary-on-fill',
    'data-[state=indeterminate]:border-primary-fill data-[state=indeterminate]:bg-primary-fill data-[state=indeterminate]:text-primary-on-fill',
    'data-[disabled]:cursor-not-allowed data-[disabled]:border-primary-border-subtle',
  ],
  {
    variants: {
      disabled: {
        false: 'cursor-pointer',
        true: '',
      } satisfies Record<'false' | 'true', string>,
      intent: {
        accent: '',
        error: '',
        info: '',
        neutral: '',
        primary: '',
        secondary: '',
        success: '',
        warning: '',
      } satisfies Record<FormFieldIntent, string>,
      invalid: {
        false: '',
        true: 'data-[invalid]:border-error-border',
      } satisfies Record<'false' | 'true', string>,
      size: {
        lg: '',
        md: '',
        sm: '',
      } satisfies Record<FormFieldSize, string>,
    },
  },
)

export const treeNodeCheckboxIndicatorCVA = cva('flex size-full items-center justify-center')
