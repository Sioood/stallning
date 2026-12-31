<script setup lang="ts">
import {
  Dialog as ArkDialog,
  useDialogContext,
  type DialogRootBaseProps as ArkDialogRootBaseProps,
  type DialogRootProviderBaseProps as ArkDialogRootProviderBaseProps,
  type UseDialogReturn,
} from '@ark-ui/vue/dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { defineComponent, h, nextTick, unref, useSlots, watch, type ClassValue } from 'vue'
import { useI18n } from 'vue-i18n'

import { useLayerZIndexRef } from '../../composables/useLayerZIndexRef'
import { splitArkAttrs } from '../../utils/ark'
import { cn } from '../../utils/cn'
import { pick } from '../../utils/object'

defineOptions({ inheritAttrs: false })

export type DialogIntent = 'neutral' | 'primary' | 'secondary' | 'accent'
export type DialogSize = 'sm' | 'md' | 'lg' | 'full'
export type ScrollBehavior = 'inside' | 'outside'

const dialogBackdropCVA = cva([
  'fixed inset-0 z-modal',
  'bg-scrim',
  'data-[state=closed]:animate-out data-[state=open]:animate-in',
  'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
  'duration-200 motion-reduce:animate-none! motion-reduce:duration-0',
])

const dialogPositionerCVA = cva('fixed inset-0 z-modal flex justify-center', {
  variants: {
    scrollBehavior: {
      inside: 'items-center',
      outside: 'items-start overflow-y-auto',
    } satisfies Record<ScrollBehavior, string>,
    size: {
      full: 'max-w-full',
      lg: 'max-w-full p-4 md:p-8',
      md: 'max-w-full p-4 md:p-8',
      sm: 'max-w-full p-4 md:p-8',
    } satisfies Record<DialogSize, string>,
  },
})

const dialogContentCVA = cva(
  [
    'relative mx-auto flex w-full flex-col',
    'border border-neutral-border-subtle shadow-lg',
    'data-[state=closed]:animate-out data-[state=open]:animate-in',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'duration-200 motion-reduce:animate-none! motion-reduce:transition-none! motion-reduce:duration-0',
    'data-has-nested:ease-[ease] data-[has-nested]:scale-[calc(1_-_var(--nested-layer-count,_0)_*_0.05)] data-[has-nested]:transition-transform data-[has-nested]:duration-200',
  ],
  {
    variants: {
      intent: {
        accent: 'bg-accent-surface',
        neutral: 'bg-neutral-surface',
        primary: 'bg-primary-surface',
        secondary: 'bg-secondary-surface',
      } satisfies Record<DialogIntent, string>,
      scrollBehavior: {
        inside: 'max-h-[calc(100dvh-4rem)]',
        outside: 'my-8',
      } satisfies Record<ScrollBehavior, string>,
      size: {
        full: 'm-2 max-w-full',
        lg: 'm-2 max-w-lg rounded-xs',
        md: 'm-2 max-w-md rounded-xs',
        sm: 'm-2 max-w-sm rounded-xs',
      } satisfies Record<DialogSize, string>,
    },
  },
)

const dialogHeaderCVA = cva('flex shrink-0 items-start justify-between gap-4 p-4', {
  variants: {
    size: {
      full: 'p-4',
      lg: 'p-4',
      md: 'p-4',
      sm: 'p-4',
    } satisfies Record<DialogSize, string>,
  },
})

const dialogTitleCVA = cva('txt-h5', {
  variants: {
    intent: {
      accent: 'text-accent-text',
      neutral: 'text-neutral-text',
      primary: 'text-primary-text',
      secondary: 'text-secondary-text',
    } satisfies Record<DialogIntent, string>,
  },
})

const dialogDescriptionCVA = cva('txt-caption mt-0.5', {
  variants: {
    intent: {
      accent: 'text-accent-text-subtle',
      neutral: 'text-neutral-text-subtle',
      primary: 'text-primary-text-subtle',
      secondary: 'text-secondary-text-subtle',
    } satisfies Record<DialogIntent, string>,
  },
})

const dialogFooterCVA = cva('flex shrink-0 justify-end', {
  variants: {
    size: {
      full: 'gap-2 p-4',
      lg: 'gap-2 p-4',
      md: 'gap-2 p-4',
      sm: 'gap-2 p-4',
    } satisfies Record<DialogSize, string>,
  },
})

type DialogCVAProps = VariantProps<typeof dialogContentCVA>

export interface UIDialogSlots {
  backdrop?: ClassValue
  positioner?: ClassValue
  content?: ClassValue
  header?: ClassValue
  body?: ClassValue
  footer?: ClassValue
  title?: ClassValue
  description?: ClassValue
  closeTrigger?: ClassValue
}

interface DialogProps
  extends Omit<ArkDialogRootBaseProps, 'open'>, Omit<ArkDialogRootProviderBaseProps, 'value'> {
  title?: string
  description?: string
  /** Show the × close button in the header. Default: `true`. */
  showCloseTrigger?: boolean
  /** Suppress rendering any trigger element in the DOM (for programmatically-controlled dialogs). Default: `false`. */
  hideTrigger?: boolean
  /**
   * When `true` (default), backdrop and positioner render in `document.body` via `<Teleport>` so
   * `position: fixed` is viewport-relative (avoids transformed ancestors e.g. playgrounds, cards).
   * Set `false` only for rare embedding cases.
   */
  portalled?: boolean
  /** Controls whether the body scrolls (`inside`) or the positioner scrolls (`outside`). Default: `'inside'`. */
  scrollBehavior?: ScrollBehavior
  intent?: DialogIntent
  size?: DialogCVAProps['size']
  ui?: Partial<UIDialogSlots>
  value?: UseDialogReturn['value']
}

const open = defineModel<boolean>('open', { default: false })

const props = withDefaults(defineProps<DialogProps>(), {
  closeOnEscape: true,
  closeOnInteractOutside: true,
  description: '',
  hideTrigger: false,
  intent: 'neutral',
  lazyMount: true,
  modal: true,
  portalled: true,
  restoreFocus: true,
  scrollBehavior: 'inside',
  showCloseTrigger: true,
  size: 'md',
  title: '',
  trapFocus: undefined,
  ui: undefined,
  unmountOnExit: true,
  value: undefined,
})

const { t } = useI18n()
const slots = useSlots()
const hasTitle = computed(() => Boolean(props.title || slots.title))

const attrs = useAttrs()
const rootAttrs = computed(() => splitArkAttrs(attrs))

const isProvider = computed(() => props.value !== undefined)

/** Vue camelizes the `aria-label` prop declared by Ark's root props. */
const providedAriaLabel = computed(() => {
  const raw = (props as unknown as { ariaLabel?: unknown }).ariaLabel
  return typeof raw === 'string' && raw.length > 0 ? raw : undefined
})
const providerAriaLabel = computed(() => {
  if (!isProvider.value) return undefined
  const raw = props.value?.getContentProps()['aria-label']
  return typeof raw === 'string' && raw.length > 0 ? raw : undefined
})
/**
 * Dialog titles are optional in the public API. A modal dialog must still have
 * an accessible name: prefer a consumer-provided `aria-label`, then the provider
 * configuration, then a localized generic label when no title is rendered.
 */
const resolvedAriaLabel = computed(() => {
  if (hasTitle.value) return undefined
  return providedAriaLabel.value ?? providerAriaLabel.value ?? t('dialog.label')
})

const rootComponent = computed(() => (isProvider.value ? ArkDialog.RootProvider : ArkDialog.Root))

/**
 * Ark always emits `aria-controls` to the content id, even while the content is
 * unmounted (`lazyMount` / `unmountOnExit`). Strip that dangling reference while
 * closed and keep the generated one once the content is mounted.
 */
const DialogTrigger = defineComponent({
  inheritAttrs: false,
  props: {
    asChild: { default: undefined, type: Boolean },
    value: { default: undefined, type: String },
  },
  setup(triggerProps, { attrs, slots }) {
    const dialog = useDialogContext()
    return () => {
      const api = unref(dialog)
      return h(
        ArkDialog.Trigger,
        {
          ...attrs,
          'aria-controls': api.open
            ? api.getTriggerProps({ value: triggerProps.value })['aria-controls']
            : undefined,
          asChild: triggerProps.asChild,
          value: triggerProps.value,
        },
        slots,
      )
    }
  },
})

let opener: HTMLElement | undefined
let pendingFocusRestore = false

function handleExitComplete() {
  if (props.value !== undefined || !pendingFocusRestore) return
  pendingFocusRestore = false
  const raw = props.finalFocusEl?.()
  const el = raw === null || raw === undefined ? opener : raw
  if (!el?.isConnected) return
  void nextTick(() => {
    if (el.isConnected) el.focus({ preventScroll: true })
  })
}

const rootProps = computed(() => {
  if (isProvider.value) {
    return pick(props, ['lazyMount', 'unmountOnExit', 'value'] as const)
  }
  return {
    ...pick(props, [
      'closeOnEscape',
      'closeOnInteractOutside',
      'defaultOpen',
      'defaultTriggerValue',
      'finalFocusEl',
      'id',
      'ids',
      'initialFocusEl',
      'lazyMount',
      'modal',
      'persistentElements',
      'preventScroll',
      'restoreFocus',
      'role',
      'triggerValue',
      'unmountOnExit',
    ] as const),
    onExitComplete: handleExitComplete,
    'onUpdate:open': (val: boolean) => {
      open.value = val
    },
    open: open.value,
    trapFocus: props.trapFocus ?? props.modal,
  }
})

/**
 * Focus restoration timing is owned by Ark/Zag. Re-applying focus before the
 * presence exit finishes races the still-active focus trap (the close trigger
 * steals focus back before unmount). Wait for the presence exit to complete,
 * then restore the configured final target once the dialog content is gone.
 */
watch(
  open,
  (isOpen, wasOpen) => {
    if (props.value !== undefined) return
    if (isOpen) {
      pendingFocusRestore = false
      const active = document.activeElement
      opener = active instanceof HTMLElement && active !== document.body ? active : undefined
      return
    }
    if (wasOpen !== true) return
    pendingFocusRestore = props.restoreFocus !== false
  },
  { flush: 'post' },
)

const backdropLayerRef = useLayerZIndexRef('modal')
const positionerLayerRef = useLayerZIndexRef('modal')
</script>

<template>
  <component :is="rootComponent" v-bind="{ ...rootAttrs, ...rootProps }">
    <ArkDialog.Context v-slot="dialog">
      <!-- Trigger area -->
      <slot name="triggers" :trigger="DialogTrigger" :dialog="dialog">
        <DialogTrigger v-if="!hideTrigger" as-child>
          <slot name="trigger">
            <UIButton type="button" variant="subtle" :intent>{{ $t('open') }}</UIButton>
          </slot>
        </DialogTrigger>
      </slot>

      <Teleport to="body" :disabled="!portalled">
        <ArkDialog.Backdrop
          v-if="modal"
          :ref="backdropLayerRef"
          :class="cn(dialogBackdropCVA(), ui?.backdrop)"
        />

        <ArkDialog.Positioner
          :ref="positionerLayerRef"
          :class="cn(dialogPositionerCVA({ scrollBehavior }), ui?.positioner)"
        >
          <ArkDialog.Content
            :aria-label="resolvedAriaLabel"
            :class="cn(dialogContentCVA({ size, intent, scrollBehavior }), ui?.content)"
          >
            <slot name="header" :dialog="dialog">
              <div :class="cn(dialogHeaderCVA(), ui?.header)">
                <div class="flex min-w-0 flex-1 flex-col gap-0.5">
                  <ArkDialog.Title
                    v-if="title || $slots.title"
                    :class="cn(dialogTitleCVA({ intent }), ui?.title)"
                  >
                    <slot name="title">{{ title }}</slot>
                  </ArkDialog.Title>
                  <ArkDialog.Description
                    v-if="description || $slots.description"
                    :class="cn(dialogDescriptionCVA({ intent }), ui?.description)"
                  >
                    <slot name="description">{{ description }}</slot>
                  </ArkDialog.Description>
                </div>
                <ArkDialog.CloseTrigger
                  v-if="showCloseTrigger"
                  as-child
                  :aria-label="t('close')"
                  :class="cn('-mt-1 shrink-0', ui?.closeTrigger)"
                >
                  <slot name="close-trigger">
                    <UIButton
                      type="button"
                      size="sm"
                      variant="ghost"
                      icon="tabler:x"
                      :intent
                      :ui="{ root: ['size-7', '!min-h-7', 'p-0'] }"
                    />
                  </slot>
                </ArkDialog.CloseTrigger>
              </div>
            </slot>

            <div
              :tabindex="scrollBehavior === 'inside' ? 0 : undefined"
              :class="
                cn(
                  'flex-1 p-4',
                  scrollBehavior === 'inside' && 'overflow-y-auto focus-visible:focus-ring',
                  ui?.body,
                )
              "
            >
              <slot :dialog="dialog" />
            </div>

            <div v-if="$slots.footer" :class="cn(dialogFooterCVA({ size }), ui?.footer)">
              <slot name="footer" :dialog="dialog" />
            </div>
          </ArkDialog.Content>
        </ArkDialog.Positioner>
      </Teleport>
    </ArkDialog.Context>
  </component>
</template>
