<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIAccordion from '~ui/app/components/Accordion/index.vue'
import UIAccordionItem from '~ui/app/components/Accordion/Item.vue'
import UIAccordionItemContent from '~ui/app/components/Accordion/ItemContent.vue'
import UIAccordionItemIndicator from '~ui/app/components/Accordion/ItemIndicator.vue'
import UIAccordionItemTrigger from '~ui/app/components/Accordion/ItemTrigger.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UILink from '~ui/app/components/Link.vue'

const selected = shallowRef('Cloud')
const added = shallowRef(false)
const bagCount = shallowRef(0)
const announcement = shallowRef('')
const colors = [
  {
    name: 'Cloud',
    swatchClass: 'bg-neutral-fill hover:bg-neutral-fill-hover',
    vesselClass: 'bg-neutral-fill',
  },
  {
    name: 'Moss',
    swatchClass: 'bg-success-fill hover:bg-success-fill-hover',
    vesselClass: 'bg-success-fill',
  },
  {
    name: 'Clay',
    swatchClass: 'bg-orange-fill hover:bg-orange-fill-hover',
    vesselClass: 'bg-orange-fill',
  },
]
const selectedColor = computed(
  () => colors.find((color) => color.name === selected.value) ?? colors[0]!,
)

function selectGlaze(name: string) {
  if (selected.value === name) return
  selected.value = name
  added.value = false
  announcement.value = `${name} glaze selected.`
}
function addToBag() {
  if (added.value) return
  added.value = true
  bagCount.value += 1
  announcement.value = `The everyday vessel in ${selected.value} added to bag.`
}
</script>

<template>
  <main id="top" class="product-page min-h-screen bg-primary-bg text-neutral-text">
    <div
      class="border-b border-neutral-border bg-primary-bg-subtle px-4 py-2 text-center text-[10px] tracking-[.13em] text-neutral-text-muted uppercase"
    >
      Complimentary shipping on orders over $75
    </div>
    <header
      class="relative flex h-[70px] items-center justify-between border-b border-neutral-border px-10 max-[640px]:h-[58px] max-[640px]:px-4"
    >
      <nav
        class="flex items-center gap-7 text-xs max-[420px]:gap-3 max-[420px]:text-[10px]"
        aria-label="Shop navigation"
      >
        <UILink
          to="#new"
          intent="neutral"
          variant="ghost"
          :ui="{ root: 'text-inherit no-underline hover:no-underline' }"
          >New</UILink
        >
        <UILink
          to="#home"
          intent="neutral"
          variant="ghost"
          :ui="{ root: 'text-inherit no-underline hover:no-underline' }"
          >Home</UILink
        >
        <UILink
          to="#about"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-inherit no-underline hover:no-underline max-[420px]:hidden',
          }"
          >Our story</UILink
        >
      </nav>
      <UILink
        to="#top"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'absolute left-1/2 -translate-x-1/2 text-sm font-semibold tracking-[.2em] text-neutral-text no-underline hover:no-underline max-[640px]:text-xs',
        }"
        >FORM &amp; FIELD</UILink
      >
      <div class="flex items-center gap-5 text-xs max-[420px]:gap-2">
        <UILink
          to="#search"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-inherit no-underline hover:no-underline max-[420px]:hidden',
          }"
          >Search</UILink
        >
        <UILink
          to="#account"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-inherit no-underline hover:no-underline max-[420px]:hidden',
          }"
          >Account</UILink
        >
        <UILink
          to="#bag"
          intent="neutral"
          variant="ghost"
          :ui="{ root: 'text-inherit no-underline hover:no-underline' }"
          >Bag ({{ bagCount }})</UILink
        >
      </div>
    </header>
    <nav
      class="mx-auto max-w-[1200px] px-10 pt-5 text-xs text-neutral-text-muted max-[640px]:px-4"
      aria-label="Breadcrumb"
    >
      <UILink
        to="#home"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'text-neutral-text-muted no-underline hover:text-neutral-text hover:no-underline',
        }"
        >Home</UILink
      ><span class="px-2" aria-hidden="true">/</span
      ><UILink
        to="#objects"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'text-neutral-text-muted no-underline hover:text-neutral-text hover:no-underline',
        }"
        >Objects</UILink
      ><span class="px-2" aria-hidden="true">/</span
      ><span class="text-neutral-text">The everyday vessel</span>
    </nav>
    <section
      class="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)] gap-14 px-10 pt-6 pb-16 max-[860px]:grid-cols-1 max-[860px]:gap-8 max-[640px]:px-4 max-[640px]:pt-4"
      aria-labelledby="product-title"
    >
      <div
        class="product-art relative grid min-h-[590px] overflow-hidden bg-primary-bg-subtle max-[860px]:aspect-[1.08] max-[860px]:min-h-0"
        role="img"
        :aria-label="`Sculptural ceramic vessel in ${selected} glaze, original illustration`"
      >
        <div
          class="art-label absolute top-5 left-5 z-10 text-[9px] tracking-[.16em] text-neutral-text-muted"
        >
          FORM STUDY <span class="px-1" aria-hidden="true">/</span> 04—24
        </div>
        <div
          class="sun absolute top-[13%] right-[15%] size-[112px] rounded-full border border-neutral-border max-[500px]:size-[74px]"
        ></div>
        <div
          class="arch absolute bottom-[8%] left-[12%] h-[74%] w-[64%] rounded-t-[48%] border border-neutral-border opacity-70"
        ></div>
        <div
          class="vessel absolute bottom-[10%] left-1/2 z-[1] h-[52%] w-[40%] -translate-x-1/2 rounded-[45%_45%_18%_18%/30%_30%_12%_12%] border border-neutral-border shadow-lg"
          :class="selectedColor.vesselClass"
        >
          <span
            class="vessel-neck absolute -top-[15%] left-[24%] h-[20%] w-[52%] rounded-[30%_30%_5%_5%] border border-neutral-border"
            :class="selectedColor.vesselClass"
          ></span
          ><span
            class="vessel-opening absolute -top-[7%] left-[29%] h-[6%] w-[42%] rounded-[50%] border border-neutral-border bg-primary-bg-subtle"
          ></span
          ><span
            class="vessel-highlight absolute top-[23%] left-[17%] h-[38%] w-px bg-neutral-bg/40"
          ></span>
        </div>
        <div class="absolute bottom-5 left-5 text-[9px] tracking-[.14em] text-neutral-text-muted">
          HAND-FINISHED STONEWARE
        </div>
        <span class="absolute right-5 bottom-5 font-mono text-[10px] text-neutral-text-muted"
          >01 / 03</span
        >
      </div>
      <div class="flex flex-col pt-8 max-[860px]:pt-0">
        <div class="mb-5 flex items-center justify-between gap-3">
          <UIBadge intent="success" variant="subtle" size="sm">Small batch</UIBadge
          ><span class="text-xs text-neutral-text-muted"
            >★★★★★ <span class="ml-1">4.9 (128 reviews)</span></span
          >
        </div>
        <p
          class="mb-2 text-[10px] font-semibold tracking-[.17em] text-neutral-text-muted uppercase"
        >
          Objects for slower mornings
        </p>
        <h1
          id="product-title"
          class="m-0 text-[clamp(34px,4.2vw,52px)] font-medium leading-[1.05] tracking-[-.055em]"
        >
          The everyday<br class="max-[860px]:hidden" />
          vessel
        </h1>
        <p class="mt-5 mb-0 max-w-[400px] text-sm leading-6 text-neutral-text-muted">
          A generous, quietly sculptural form for flowers, branches, or simply the light on your
          shelf.
        </p>
        <div class="mt-7 flex items-baseline gap-3">
          <span class="text-xl font-medium">$68</span
          ><span class="text-xs text-neutral-text-muted"
            >USD <span aria-hidden="true">·</span> taxes included</span
          >
        </div>
        <fieldset class="mt-8 border-0 p-0">
          <legend class="mb-3 text-xs font-medium">
            Glaze <span class="text-neutral-text-muted">— {{ selected }}</span>
          </legend>
          <div class="flex gap-3">
            <UIButton
              v-for="color in colors"
              :key="color.name"
              type="button"
              variant="subtle"
              intent="neutral"
              size="sm"
              :aria-label="color.name"
              :aria-pressed="selected === color.name"
              :ui="{
                root: [
                  '!h-9 !w-9 !min-w-9 rounded-full p-0',
                  color.swatchClass,
                  selected === color.name
                    ? 'ring-2 ring-primary-border-strong ring-offset-2 ring-offset-primary-bg'
                    : '',
                ],
              }"
              @click="selectGlaze(color.name)"
            >
              <span
                v-if="selected === color.name"
                class="size-2 rounded-full bg-neutral-text"
                aria-hidden="true"
              ></span>
            </UIButton>
          </div>
        </fieldset>
        <UIButton class="mt-8 w-full" type="button" intent="neutral" size="lg" @click="addToBag">{{
          added ? 'Added to bag ✓' : 'Add to bag — $68'
        }}</UIButton>
        <p class="mt-3 mb-0 text-center text-xs text-neutral-text-muted">
          Free shipping · Carefully packed in recycled materials
        </p>
        <UIAccordion
          class="mt-8 border-t border-neutral-border"
          :collapsible="true"
          :multiple="true"
        >
          <UIAccordionItem value="details">
            <UIAccordionItemTrigger
              >Details &amp; dimensions<UIAccordionItemIndicator
            /></UIAccordionItemTrigger>
            <UIAccordionItemContent
              ><p class="m-0 txt-caption text-neutral-text-subtle">
                Wheel-thrown stoneware. 8 in tall × 6 in wide. Each piece carries subtle variations
                from the maker’s hands.
              </p></UIAccordionItemContent
            >
          </UIAccordionItem>
          <UIAccordionItem value="materials">
            <UIAccordionItemTrigger
              >Materials &amp; care<UIAccordionItemIndicator
            /></UIAccordionItemTrigger>
            <UIAccordionItemContent
              ><p class="m-0 txt-caption text-neutral-text-subtle">
                Locally sourced clay with a food-safe, lead-free glaze. Hand wash with a soft cloth.
              </p></UIAccordionItemContent
            >
          </UIAccordionItem>
          <UIAccordionItem value="shipping">
            <UIAccordionItemTrigger
              >Shipping &amp; returns<UIAccordionItemIndicator
            /></UIAccordionItemTrigger>
            <UIAccordionItemContent
              ><p class="m-0 txt-caption text-neutral-text-subtle">
                Ships in 2–3 business days. Returns accepted within 30 days.
              </p></UIAccordionItemContent
            >
          </UIAccordionItem>
        </UIAccordion>
      </div>
    </section>
    <section
      class="border-y border-neutral-border bg-primary-bg-subtle px-10 py-12 text-center max-[640px]:px-4"
    >
      <p class="m-0 text-[10px] tracking-[.16em] text-neutral-text-muted uppercase">
        Made to live with
      </p>
      <p class="mx-auto mt-3 mb-0 max-w-[510px] text-xl leading-relaxed tracking-tight">
        Useful things can be beautiful. Beautiful things can be used every day.
      </p>
    </section>
    <footer
      class="flex justify-between gap-4 px-10 py-6 text-[10px] tracking-[.08em] text-neutral-text-muted max-[640px]:flex-col max-[640px]:px-4"
    >
      <span>FORM &amp; FIELD <span aria-hidden="true">·</span> MADE WITH INTENTION</span>
      <nav class="flex flex-wrap items-center gap-x-2 gap-y-1" aria-label="Footer">
        <UILink
          to="#care"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-muted no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Care</UILink
        ><span aria-hidden="true">·</span>
        <UILink
          to="#shipping-info"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-muted no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Shipping</UILink
        ><span aria-hidden="true">·</span>
        <UILink
          to="#instagram"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-muted no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Instagram</UILink
        >
      </nav>
    </footer>
    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
  </main>
</template>

<style scoped>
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
