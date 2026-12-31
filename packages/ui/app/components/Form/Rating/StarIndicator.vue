<script setup lang="ts">
import {
  ratingChromeKey,
  type RatingIntent,
  type RatingSize,
} from '~/utils/Components/Form/Rating/context'
import { ratingStarIconCVA } from '~/utils/Components/Form/Rating/variants'

import type { ClassValue } from 'vue'

defineOptions({ inheritAttrs: false })

export interface RatingStarIndicatorProps {
  half?: boolean
  highlighted?: boolean
  intent?: RatingIntent
  size?: RatingSize
  ui?: ClassValue
}

const props = withDefaults(defineProps<RatingStarIndicatorProps>(), {
  half: false,
  highlighted: false,
  intent: 'primary',
  size: 'md',
  ui: undefined,
})

const chrome = inject(ratingChromeKey, null)
const invalid = computed(() => chrome?.invalid?.value ?? false)

const state = computed<'empty' | 'full' | 'half'>(() => {
  if (!props.highlighted) return 'empty'
  if (props.half) return 'half'
  return 'full'
})

const iconName = computed(() => {
  if (state.value === 'empty') return 'tabler:star'
  if (state.value === 'half') return 'tabler:star-half-filled'
  return 'tabler:star-filled'
})
</script>

<template>
  <Icon
    :name="iconName"
    :class="cn(ratingStarIconCVA({ intent, invalid, size, state }), ui)"
    aria-hidden="true"
  />
</template>
