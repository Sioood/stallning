<script setup lang="ts">
import { musicFormatSeries } from '~ui/app/components/Chart/stacked-bar-data'
</script>

<template>
  <div class="flex w-full max-w-2xl flex-col gap-4 p-4">
    <section
      class="flex flex-col gap-2 rounded-xl border border-neutral-border-subtle bg-neutral-surface p-4"
    >
      <h3 class="txt-h3 text-neutral-text">Top center (default)</h3>
      <p class="txt-caption text-neutral-text-subtle">
        Read-only legend (no selection or toggle); swatch colors fall back to theme-aware DS tokens
        when the legend is rendered outside a chart root.
      </p>
      <UIChartLegend :series="musicFormatSeries" placement="top-center" />
    </section>
    <section
      class="flex flex-col gap-2 rounded-xl border border-neutral-border-subtle bg-neutral-surface p-4"
    >
      <h3 class="txt-h3 text-neutral-text">Bottom end</h3>
      <UIChartLegend :series="musicFormatSeries" placement="bottom-end" size="lg" />
    </section>
    <section
      class="flex flex-row items-center gap-4 rounded-xl border border-neutral-border-subtle bg-neutral-surface p-4"
    >
      <h3 class="txt-h3 shrink-0 text-neutral-text">Right</h3>
      <UIChartLegend :series="musicFormatSeries" placement="right-center" />
    </section>
  </div>
</template>
