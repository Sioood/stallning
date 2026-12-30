<script setup lang="ts">
import { useProgress } from '@ark-ui/vue/progress'

const intents = ['neutral', 'primary', 'secondary', 'accent'] as const
const sizes = ['sm', 'md', 'lg'] as const
const circularSizes = ['sm', 'md', 'lg', 'icon-sm', 'icon-md', 'icon-lg'] as const
const values = [18, 56, 100] as const

const externalProgress = useProgress({ max: 100, min: 0 })
externalProgress.value.setValue(68)
</script>

<template>
  <div class="flex w-full flex-col gap-8 text-neutral-text">
    <section class="flex flex-col gap-4">
      <div>
        <h3 class="text-lg font-semibold">Linear progress</h3>
        <p class="mt-1 text-sm text-neutral-text-subtle">
          Determinate values, all supported sizes and color intents.
        </p>
      </div>

      <div
        v-for="intent in intents"
        :key="intent"
        class="flex flex-col gap-3 rounded-xl border border-neutral-border-subtle bg-neutral-surface px-4 py-4"
      >
        <h4 class="font-semibold capitalize">{{ intent }}</h4>
        <div class="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          <UIProgress
            v-for="(size, index) in sizes"
            :key="size"
            :model-value="values[index]"
            :label="`${size} · ${values[index]}%`"
            :intent
            :size
          />
        </div>
      </div>

      <div
        class="grid gap-4 rounded-xl border border-neutral-border-subtle bg-neutral-surface px-4 py-4 sm:grid-cols-2"
      >
        <div>
          <h4 class="mb-3 font-semibold">Vertical</h4>
          <div class="flex h-40 items-end gap-6">
            <UIProgress
              v-for="(intent, index) in intents"
              :key="intent"
              :model-value="values[index % values.length]"
              :label="intent"
              :intent
              orientation="vertical"
              size="sm"
            />
          </div>
        </div>
        <div>
          <h4 class="mb-3 font-semibold">Indeterminate</h4>
          <UIProgress :model-value="undefined" label="Loading" intent="primary" />
          <p class="mt-2 text-sm text-neutral-text-subtle">
            Use when the amount of work is not yet known.
          </p>
        </div>
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <div>
        <h3 class="text-lg font-semibold">Circular progress</h3>
        <p class="mt-1 text-sm text-neutral-text-subtle">
          Labelled and compact icon sizes, including indeterminate states.
        </p>
      </div>
      <div
        v-for="intent in intents"
        :key="intent"
        class="flex flex-col gap-3 rounded-xl border border-neutral-border-subtle bg-neutral-surface px-4 py-4"
      >
        <h4 class="font-semibold capitalize">{{ intent }}</h4>
        <div class="flex flex-wrap items-end gap-5">
          <UIProgressCircular
            v-for="(size, index) in circularSizes"
            :key="size"
            :model-value="values[index % values.length]"
            :label="size"
            :intent
            :size
          />
        </div>
      </div>

      <div class="rounded-xl border border-neutral-border-subtle bg-neutral-surface px-4 py-4">
        <h4 class="mb-3 font-semibold">Indeterminate</h4>
        <div class="flex flex-wrap items-end gap-5">
          <UIProgressCircular
            v-for="size in circularSizes"
            :key="size"
            :model-value="undefined"
            :label="size"
            :size
          />
        </div>
      </div>
    </section>

    <section
      class="flex flex-col gap-3 rounded-xl border border-neutral-border-subtle bg-neutral-surface px-4 py-4"
    >
      <div>
        <h3 class="text-lg font-semibold">RootProvider mode</h3>
        <p class="mt-1 text-sm text-neutral-text-subtle">
          Both indicators share a value from the external <code>useProgress()</code> API.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-8">
        <UIProgress :value="externalProgress" label="Synced" intent="accent" />
        <UIProgressCircular
          :value="externalProgress"
          label="Circular synced"
          intent="accent"
          size="md"
        />
      </div>
    </section>
  </div>
</template>
