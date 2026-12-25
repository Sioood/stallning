<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'

const selected = shallowRef('Cloud')
const added = shallowRef(false)
const colors = [
  { className: 'bg-[#e9e5dc]', name: 'Cloud', value: '#e9e5dc' },
  { className: 'bg-[#777d63]', name: 'Moss', value: '#777d63' },
  { className: 'bg-[#bc7258]', name: 'Clay', value: '#bc7258' },
]
const selectedColor = computed(
  () => colors.find((color) => color.name === selected.value) ?? colors[0]!,
)

function addToBag() {
  added.value = true
}
</script>

<template>
  <main
    class="product-page min-h-screen bg-[var(--color-primary-bg)] text-[var(--color-neutral-text)] [--line:var(--color-neutral-border)] [--muted:var(--color-neutral-text-muted)] [--wash:var(--color-primary-bg-subtle)]"
  >
    <div
      class="border-b border-[var(--line)] bg-[var(--wash)] px-4 py-2 text-center text-[10px] tracking-[.13em] text-[var(--muted)] uppercase"
    >
      Complimentary shipping on orders over $75
    </div>
    <header
      class="flex h-[70px] items-center justify-between border-b border-[var(--line)] px-10 max-[640px]:h-[58px] max-[640px]:px-4"
    >
      <nav
        class="flex items-center gap-7 text-xs max-[420px]:gap-3 max-[420px]:text-[10px]"
        aria-label="Shop navigation"
      >
        <a href="#new" class="text-inherit no-underline">New</a
        ><a href="#home" class="text-inherit no-underline">Home</a
        ><a href="#about" class="text-inherit no-underline max-[420px]:hidden">Our story</a>
      </nav>
      <a
        href="#top"
        class="absolute left-1/2 -translate-x-1/2 text-sm font-semibold tracking-[.2em] text-[var(--color-neutral-text)] no-underline max-[640px]:text-xs"
        >FORM & FIELD</a
      >
      <div class="flex items-center gap-5 text-xs max-[420px]:gap-2">
        <a href="#search" class="text-inherit no-underline max-[420px]:hidden">Search</a
        ><a href="#account" class="text-inherit no-underline max-[420px]:hidden">Account</a
        ><a href="#bag" class="text-inherit no-underline">Bag (0)</a>
      </div>
    </header>
    <nav
      class="mx-auto max-w-[1200px] px-10 pt-5 text-xs text-[var(--muted)] max-[640px]:px-4"
      aria-label="Breadcrumb"
    >
      <a href="#home" class="text-inherit no-underline">Home</a
      ><span class="px-2" aria-hidden="true">/</span
      ><a href="#objects" class="text-inherit no-underline">Objects</a
      ><span class="px-2" aria-hidden="true">/</span
      ><span class="text-[var(--color-neutral-text)]">The everyday vessel</span>
    </nav>
    <section
      class="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)] gap-14 px-10 pt-6 pb-16 max-[860px]:grid-cols-1 max-[860px]:gap-8 max-[640px]:px-4 max-[640px]:pt-4"
      aria-labelledby="product-title"
    >
      <div
        class="product-art relative grid min-h-[590px] overflow-hidden bg-[var(--wash)] max-[860px]:min-h-0 max-[860px]:aspect-[1.08]"
        :style="{ '--vessel-color': selectedColor.value }"
        role="img"
        :aria-label="`Sculptural ceramic vessel in ${selected} glaze, original illustration`"
      >
        <div
          class="art-label absolute top-5 left-5 z-10 text-[9px] tracking-[.16em] text-[var(--muted)]"
        >
          FORM STUDY <span class="px-1" aria-hidden="true">/</span> 04—24
        </div>
        <div
          class="sun absolute top-[13%] right-[15%] size-[112px] rounded-full border border-[var(--line)] max-[500px]:size-[74px]"
        ></div>
        <div
          class="arch absolute bottom-[8%] left-[12%] h-[74%] w-[64%] rounded-t-[48%] border border-[var(--line)] opacity-70"
        ></div>
        <div
          class="vessel absolute bottom-[10%] left-1/2 z-[1] h-[52%] w-[40%] -translate-x-1/2 rounded-[45%_45%_18%_18%/30%_30%_12%_12%] border border-black/10 bg-[var(--vessel-color)] shadow-[12px_18px_28px_rgba(30,28,21,.14)]"
        >
          <span
            class="vessel-neck absolute -top-[15%] left-[24%] h-[20%] w-[52%] rounded-[30%_30%_5%_5%] border border-black/10 bg-[var(--vessel-color)]"
          ></span
          ><span
            class="vessel-opening absolute -top-[7%] left-[29%] h-[6%] w-[42%] rounded-[50%] border border-black/20 bg-[var(--wash)]"
          ></span
          ><span
            class="vessel-highlight absolute top-[23%] left-[17%] h-[38%] w-px bg-white/40"
          ></span>
        </div>
        <div class="absolute bottom-5 left-5 text-[9px] tracking-[.14em] text-[var(--muted)]">
          HAND-FINISHED STONEWARE
        </div>
        <span class="absolute right-5 bottom-5 font-mono text-[10px] text-[var(--muted)]"
          >01 / 03</span
        >
      </div>
      <div class="flex flex-col pt-8 max-[860px]:pt-0">
        <div class="mb-5 flex items-center justify-between gap-3">
          <UIBadge intent="success" variant="subtle" size="sm">Small batch</UIBadge
          ><span class="text-xs text-[var(--muted)]"
            >★★★★★ <span class="ml-1">4.9 (128 reviews)</span></span
          >
        </div>
        <p class="mb-2 text-[10px] font-semibold tracking-[.17em] text-[var(--muted)] uppercase">
          Objects for slower mornings
        </p>
        <h1
          id="product-title"
          class="m-0 text-[clamp(34px,4.2vw,52px)] font-medium leading-[1.05] tracking-[-.055em]"
        >
          The everyday<br class="max-[860px]:hidden" />
          vessel
        </h1>
        <p class="mt-5 mb-0 max-w-[400px] text-sm leading-6 text-[var(--muted)]">
          A generous, quietly sculptural form for flowers, branches, or simply the light on your
          shelf.
        </p>
        <div class="mt-7 flex items-baseline gap-3">
          <span class="text-xl font-medium">$68</span
          ><span class="text-xs text-[var(--muted)]"
            >USD <span aria-hidden="true">·</span> taxes included</span
          >
        </div>
        <fieldset class="mt-8 border-0 p-0">
          <legend class="mb-3 text-xs font-medium">
            Glaze <span class="text-[var(--muted)]">— {{ selected }}</span>
          </legend>
          <div class="flex gap-3">
            <UIButton
              v-for="color in colors"
              :key="color.name"
              type="button"
              variant="outline"
              intent="neutral"
              size="sm"
              :ui="{ root: `!h-9 !w-9 !min-w-9 rounded-full p-0 ${color.className}` }"
              :class="{
                'ring-2 ring-[var(--color-success-border)] ring-offset-2': selected === color.name,
              }"
              :aria-label="color.name"
              :aria-pressed="selected === color.name"
              @click="selected = color.name"
            >
              <span
                v-if="selected === color.name"
                class="size-2 rounded-full bg-[var(--color-neutral-text)]"
                aria-hidden="true"
              ></span>
            </UIButton>
          </div>
        </fieldset>
        <UIButton
          class="mt-8 w-full"
          type="button"
          intent="neutral"
          variant="solid"
          size="lg"
          @click="addToBag"
          >{{ added ? 'Added to bag ✓' : 'Add to bag — $68' }}</UIButton
        >
        <p class="mt-3 mb-0 text-center text-xs text-[var(--muted)]">
          Free shipping · Carefully packed in recycled materials
        </p>
        <div class="mt-8 border-y border-[var(--line)]">
          <details class="border-b border-[var(--line)] py-4">
            <summary class="cursor-pointer list-none text-sm font-medium">
              Details & dimensions
              <span class="float-right text-[var(--muted)]" aria-hidden="true">+</span>
            </summary>
            <p class="mb-0 mt-3 text-xs leading-5 text-[var(--muted)]">
              Wheel-thrown stoneware. 8 in tall × 6 in wide. Each piece carries subtle variations
              from the maker’s hands.
            </p>
          </details>
          <details class="border-b border-[var(--line)] py-4">
            <summary class="cursor-pointer list-none text-sm font-medium">
              Materials & care
              <span class="float-right text-[var(--muted)]" aria-hidden="true">+</span>
            </summary>
            <p class="mb-0 mt-3 text-xs leading-5 text-[var(--muted)]">
              Locally sourced clay with a food-safe, lead-free glaze. Hand wash with a soft cloth.
            </p>
          </details>
          <details class="py-4">
            <summary class="cursor-pointer list-none text-sm font-medium">
              Shipping & returns
              <span class="float-right text-[var(--muted)]" aria-hidden="true">+</span>
            </summary>
            <p class="mb-0 mt-3 text-xs leading-5 text-[var(--muted)]">
              Ships in 2–3 business days. Returns accepted within 30 days.
            </p>
          </details>
        </div>
      </div>
    </section>
    <section
      class="border-y border-[var(--line)] bg-[var(--wash)] px-10 py-12 text-center max-[640px]:px-4"
    >
      <p class="m-0 text-[10px] tracking-[.16em] text-[var(--muted)] uppercase">
        Made to live with
      </p>
      <p class="mx-auto mt-3 mb-0 max-w-[510px] text-xl leading-relaxed tracking-tight">
        Useful things can be beautiful. Beautiful things can be used every day.
      </p>
    </section>
    <footer
      class="flex justify-between gap-4 px-10 py-6 text-[10px] tracking-[.08em] text-[var(--muted)] max-[640px]:flex-col max-[640px]:px-4"
    >
      <span>FORM & FIELD <span aria-hidden="true">·</span> MADE WITH INTENTION</span
      ><span
        >Care <span class="px-2" aria-hidden="true">·</span> Shipping
        <span class="px-2" aria-hidden="true">·</span> Instagram</span
      >
    </footer>
  </main>
</template>

<style scoped>
.product-page {
  box-sizing: border-box;
  min-height: 100vh;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
}
.product-page :deep(button:focus-visible),
.product-page a:focus-visible,
.product-page summary:focus-visible {
  outline: 2px solid var(--color-success-border);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .product-page *,
  .product-page *::before,
  .product-page *::after {
    animation: none !important;
    scroll-behavior: auto !important;
    transition: none !important;
  }
}
</style>
