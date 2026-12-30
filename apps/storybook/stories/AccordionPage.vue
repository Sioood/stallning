<script setup lang="ts">
import { useAccordion } from '@ark-ui/vue/accordion'

import Accordion from '@stallning/ui/app/components/Accordion/index.vue'
import AccordionItem from '@stallning/ui/app/components/Accordion/Item.vue'
import AccordionItemContent from '@stallning/ui/app/components/Accordion/ItemContent.vue'
import AccordionItemContext from '@stallning/ui/app/components/Accordion/ItemContext.vue'
import AccordionItemIndicator from '@stallning/ui/app/components/Accordion/ItemIndicator.vue'
import AccordionItemTrigger from '@stallning/ui/app/components/Accordion/ItemTrigger.vue'

import { computed, ref } from 'vue'

const controlledValue = ref<string[]>(['retention'])
const externallyManaged = useAccordion({ collapsible: true, multiple: true })
const accordionIntents = ['neutral', 'primary', 'secondary', 'accent'] as const
const intentBorderClasses = {
  accent: 'border-accent-border',
  neutral: 'border-neutral-border',
  primary: 'border-primary-border',
  secondary: 'border-secondary-border',
} satisfies Record<(typeof accordionIntents)[number], string>
const intentTextClasses = {
  accent: 'text-accent-text',
  neutral: 'text-neutral-text',
  primary: 'text-primary-text',
  secondary: 'text-secondary-text',
} satisfies Record<(typeof accordionIntents)[number], string>
const controlledSummary = computed(() =>
  controlledValue.value.length ? controlledValue.value.join(', ') : 'None open',
)

const baseItems = [
  {
    body: 'A compact disclosure pattern with keyboard navigation, managed focus, and clear expanded state announced to assistive technology.',
    title: 'What does this component provide?',
    value: 'component',
  },
  {
    body: 'Yes. Set multiple on the root when the content benefits from comparing or referencing multiple sections at once.',
    title: 'Can more than one section stay open?',
    value: 'multiple',
  },
  {
    body: 'The panel follows Ark UI’s mounting options. Keep content lightweight, or use lazyMount and unmountOnExit when appropriate.',
    title: 'How is the content mounted?',
    value: 'content',
  },
]
</script>

<template>
  <main class="min-h-screen bg-background text-foreground">
    <div class="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header class="max-w-2xl border-b border-neutral-border-subtle pb-8">
        <p class="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          UI / Disclosure
        </p>
        <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">Accordion</h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
          Expandable sections for progressive disclosure. Built on the existing Ark UI primitive and
          designed to stay legible in narrow layouts.
        </p>
      </header>

      <div class="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] lg:gap-16">
        <div class="min-w-0 space-y-12">
          <section aria-labelledby="basic-heading">
            <div class="mb-4">
              <h2 id="basic-heading" class="text-sm font-semibold">Default behavior</h2>
              <p class="mt-1 text-sm text-muted-foreground">
                Single panel open · initially expanded
              </p>
            </div>
            <Accordion :default-value="['component']" collapsible class="flex-col">
              <AccordionItem
                v-for="(item, index) in baseItems"
                :key="item.value"
                :value="item.value"
                class="flex-col items-stretch border-b border-neutral-border-subtle first:border-t"
              >
                <AccordionItemTrigger
                  class="min-h-14 gap-4 py-4 text-sm font-medium text-neutral-text hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
                >
                  <span class="flex min-w-0 items-center gap-3 text-left">
                    <span class="w-5 shrink-0 font-mono text-xs text-neutral-text"
                      >0{{ index + 1 }}</span
                    >
                    <span>{{ item.title }}</span>
                  </span>
                  <AccordionItemIndicator
                    class="size-4 shrink-0 text-muted-foreground transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent
                  class="pb-5 pl-8 pr-8 text-sm leading-6 text-muted-foreground"
                >
                  {{ item.body }}
                </AccordionItemContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section aria-labelledby="intent-heading">
            <div class="mb-4">
              <h2 id="intent-heading" class="text-sm font-semibold">Intent variants</h2>
              <p class="mt-1 text-sm text-muted-foreground">
                The four existing semantic intents, using the same Accordion API.
              </p>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="intent in accordionIntents"
                :key="intent"
                :data-intent="intent"
                :class="['border p-3', intentBorderClasses[intent]]"
              >
                <Accordion :intent="intent" :default-value="[intent]" collapsible class="flex-col">
                  <AccordionItem :value="intent" class="flex-col items-stretch">
                    <AccordionItemTrigger
                      :class="[
                        'min-h-12 gap-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                        intentTextClasses[intent],
                      ]"
                    >
                      <span class="capitalize">{{ intent }} intent</span>
                      <AccordionItemIndicator
                        class="size-4 text-muted-foreground transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                      />
                    </AccordionItemTrigger>
                    <AccordionItemContent class="pb-2 text-sm leading-6 text-muted-foreground">
                      Existing {{ intent }} intent styling.
                    </AccordionItemContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </section>

          <section aria-labelledby="controlled-heading">
            <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="controlled-heading" class="text-sm font-semibold">Controlled state</h2>
                <p class="mt-1 text-sm text-muted-foreground">
                  Parent owns and updates the open value
                </p>
              </div>
              <p class="font-mono text-xs text-muted-foreground" aria-live="polite">
                {{ controlledSummary }}
              </p>
            </div>
            <Accordion v-model="controlledValue" multiple collapsible class="flex-col">
              <AccordionItem
                value="retention"
                class="flex-col items-stretch border-y border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-14 gap-4 py-4 text-sm font-medium text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>Retention policy</span>
                  <AccordionItemIndicator
                    class="size-4 text-muted-foreground transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent class="pb-5 text-sm leading-6 text-muted-foreground">
                  Keep operational data only as long as it remains useful for investigation and
                  reporting.
                </AccordionItemContent>
              </AccordionItem>
              <AccordionItem
                value="privacy"
                class="flex-col items-stretch border-b border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-14 gap-4 py-4 text-sm font-medium text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>Privacy controls</span>
                  <AccordionItemIndicator
                    class="size-4 text-muted-foreground transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent class="pb-5 text-sm leading-6 text-muted-foreground">
                  Review access and data handling rules from a single, predictable settings surface.
                </AccordionItemContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section aria-labelledby="orientation-heading">
            <div class="mb-4">
              <h2 id="orientation-heading" class="text-sm font-semibold">Horizontal orientation</h2>
              <p class="mt-1 text-sm text-muted-foreground">
                Items lay out side by side and remain keyboard operable
              </p>
            </div>
            <Accordion orientation="horizontal" multiple collapsible class="flex-row gap-3">
              <AccordionItem
                v-for="item in baseItems.slice(0, 2)"
                :key="item.value"
                :value="item.value"
                class="min-w-0 flex-1 flex-col items-stretch border border-neutral-border-subtle p-3"
              >
                <AccordionItemTrigger
                  class="min-h-12 gap-3 py-2 text-left text-sm font-medium text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span class="min-w-0">{{ item.title }}</span>
                  <AccordionItemIndicator
                    class="size-4 shrink-0 text-muted-foreground transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent class="pt-3 text-sm leading-6 text-muted-foreground">
                  {{ item.body }}
                </AccordionItemContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>

        <aside class="min-w-0 space-y-10 lg:border-l lg:border-neutral-border-subtle lg:pl-8">
          <section aria-labelledby="disabled-heading">
            <div class="mb-4">
              <h2 id="disabled-heading" class="text-sm font-semibold">Disabled item</h2>
              <p class="mt-1 text-sm text-muted-foreground">
                Unavailable items communicate their state and cannot activate
              </p>
            </div>
            <Accordion collapsible class="flex-col">
              <AccordionItem
                value="available"
                class="flex-col items-stretch border-y border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-12 gap-3 py-3 text-sm font-medium text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>Available section</span>
                  <AccordionItemIndicator class="size-4 text-muted-foreground" />
                </AccordionItemTrigger>
                <AccordionItemContent class="pb-4 text-sm leading-6 text-muted-foreground"
                  >This section can be opened.</AccordionItemContent
                >
              </AccordionItem>
              <AccordionItem
                value="unavailable"
                disabled
                class="flex-col items-stretch border-b border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-12 gap-3 py-3 text-left text-sm font-medium text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>Unavailable section</span>
                  <span class="text-xs font-normal">Disabled</span>
                </AccordionItemTrigger>
                <AccordionItemContent>Not available</AccordionItemContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section aria-labelledby="provider-heading">
            <div class="mb-4">
              <h2 id="provider-heading" class="text-sm font-semibold">RootProvider</h2>
              <p class="mt-1 text-sm text-muted-foreground">
                External Ark controller passed through the existing value prop
              </p>
            </div>
            <Accordion :value="externallyManaged" class="flex-col">
              <AccordionItem
                value="provider"
                class="flex-col items-stretch border-y border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-12 gap-3 py-3 text-sm font-medium text-neutral-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>Provider-managed panel</span>
                  <AccordionItemIndicator
                    class="size-4 text-muted-foreground transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent class="pb-4 text-sm leading-6 text-muted-foreground"
                  >State is owned by Ark’s useAccordion controller outside the root
                  component.</AccordionItemContent
                >
                <AccordionItemContext v-slot="state">
                  <p class="mt-3 font-mono text-xs text-muted-foreground" aria-live="polite">
                    Context: {{ state.expanded ? 'expanded' : 'collapsed' }}
                  </p>
                </AccordionItemContext>
              </AccordionItem>
            </Accordion>
          </section>

          <section
            aria-labelledby="guidance-heading"
            class="border-t border-neutral-border-subtle pt-5"
          >
            <h2
              id="guidance-heading"
              class="text-xs font-medium uppercase tracking-wide text-muted-foreground"
            >
              Interaction notes
            </h2>
            <ul class="mt-3 list-disc space-y-2 pl-4 text-sm leading-5 text-muted-foreground">
              <li>Tab moves focus to the next trigger.</li>
              <li>Arrow keys move between triggers; Home and End reach the boundaries.</li>
              <li>Reduced-motion preferences remove indicator transitions.</li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  </main>
</template>
