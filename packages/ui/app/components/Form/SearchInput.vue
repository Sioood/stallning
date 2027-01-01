<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import type { ClassValue } from 'vue'
import type { UIInputSlots } from '~/utils/Components/Form/context'

type SearchInputSize = 'sm' | 'md' | 'lg'
type SearchInputIntent = 'accent' | 'neutral' | 'primary' | 'secondary'

export interface UIFormSearchInputSlots {
  root?: ClassValue
  shell?: ClassValue
  input?: ClassValue
}

export interface FormSearchInputProps {
  debounce?: number
  disabled?: boolean
  intent?: SearchInputIntent
  label?: string
  placeholder?: string
  size?: SearchInputSize
  showPending?: boolean
  ui?: Partial<UIFormSearchInputSlots>
}

export interface UIFormSearchInputExpose {
  flushSearch: () => void
  cancelSearch: () => void
}

defineOptions({ inheritAttrs: false })

const modelValue = defineModel<string>({ default: '' })

const props = withDefaults(defineProps<FormSearchInputProps>(), {
  debounce: 300,
  disabled: false,
  intent: 'primary',
  label: undefined,
  placeholder: undefined,
  showPending: false,
  size: 'md',
  ui: undefined,
})

const { t, te } = useI18n()

const resolvedPlaceholder = computed(
  () =>
    props.placeholder ?? (te('input.searchPlaceholder') ? t('input.searchPlaceholder') : 'Search…'),
)

const inputValue = ref(modelValue.value)
const debouncedQuery = refDebounced(inputValue, () => props.debounce)

const effectiveQuery = computed(() => (inputValue.value.trim() === '' ? '' : debouncedQuery.value))

watch(effectiveQuery, (next) => {
  if (modelValue.value !== next) {
    modelValue.value = next
  }
})

watch(modelValue, (next) => {
  const normalized = next ?? ''
  if (inputValue.value !== normalized) {
    inputValue.value = normalized
  }
})

const isPending = computed(
  () =>
    props.showPending &&
    inputValue.value.trim() !== '' &&
    effectiveQuery.value !== inputValue.value,
)

function flushSearch() {
  const next = inputValue.value.trim() === '' ? '' : inputValue.value
  if (modelValue.value !== next) {
    modelValue.value = next
  }
}

function cancelSearch() {
  const normalized = modelValue.value ?? ''
  if (inputValue.value !== normalized) {
    inputValue.value = normalized
  }
}

function onBlur() {
  flushSearch()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    flushSearch()
  }
}

onBeforeUnmount(() => {
  cancelSearch()
})

defineExpose<UIFormSearchInputExpose>({
  cancelSearch,
  flushSearch,
})
</script>

<template>
  <div :class="cn('min-w-0 flex-1', props.ui?.root)">
    <UIFormInput
      v-bind="$attrs"
      v-model="inputValue"
      type="text"
      role="searchbox"
      inputmode="search"
      autocomplete="off"
      :disabled="props.disabled"
      :intent="props.intent"
      :label="props.label"
      :placeholder="resolvedPlaceholder"
      :size="props.size"
      leading-icon="tabler:search"
      clearable
      :state="isPending ? 'loading' : 'default'"
      :trailing="isPending"
      loading-icon="tabler:loader-2"
      :ui="
        {
          input: props.ui?.input,
          root: 'w-full',
          shell: props.ui?.shell,
        } satisfies Partial<UIInputSlots>
      "
      @blur="onBlur"
      @keydown="onKeydown"
    />
  </div>
</template>
