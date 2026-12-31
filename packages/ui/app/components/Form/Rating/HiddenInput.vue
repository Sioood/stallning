<script setup lang="ts">
import { RatingGroup as ArkRatingGroup } from '@ark-ui/vue/rating-group'

import { ratingChromeKey } from '~/utils/Components/Form/Rating/context'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface RatingHiddenInputProps {
  ui?: ClassValue
}

const props = withDefaults(defineProps<RatingHiddenInputProps>(), {
  ui: undefined,
})

const attrs = useAttrs()
const chrome = inject(ratingChromeKey, null)
const invalid = computed(() => chrome?.invalid?.value ?? false)

const inputAttrs = computed(() => {
  const { ui: _ui, ...rest } = attrs as Record<string, unknown> & { ui?: ClassValue }
  return rest
})
</script>

<template>
  <ArkRatingGroup.HiddenInput
    v-bind="inputAttrs"
    :aria-invalid="invalid || undefined"
    :class="cn(inputAttrs.class as ClassValue, props.ui)"
  />
</template>
