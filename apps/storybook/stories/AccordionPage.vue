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
const intentLabels = {
  accent: 'accent',
  neutral: 'neutre',
  primary: 'primaire',
  secondary: 'secondaire',
} as const
const controlledLabels: Record<string, string> = {
  privacy: 'Confidentialité',
  retention: 'Conservation',
}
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
  controlledValue.value.length
    ? controlledValue.value.map((value) => controlledLabels[value] ?? value).join(', ')
    : 'Aucun panneau ouvert',
)

const baseItems = [
  {
    body: 'Un motif de divulgation compact avec navigation au clavier, gestion du focus et état ouvert clairement annoncé aux technologies d’assistance.',
    title: 'Que fournit ce composant ?',
    value: 'component',
  },
  {
    body: 'Oui. Activez multiple sur la racine lorsque le contenu gagne à comparer ou consulter plusieurs sections à la fois.',
    title: 'Plusieurs sections peuvent-elles rester ouvertes ?',
    value: 'multiple',
  },
  {
    body: 'Le panneau suit les options de montage d’Ark UI. Gardez le contenu léger, ou utilisez lazyMount et unmountOnExit le cas échéant.',
    title: 'Comment le contenu est-il monté ?',
    value: 'content',
  },
]
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text">
    <div class="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header class="max-w-2xl border-b border-neutral-border-subtle pb-8">
        <p class="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-neutral-text-subtle">
          UI / Divulgation
        </p>
        <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">Accordéon</h1>
        <p class="mt-3 text-sm leading-6 text-neutral-text-subtle sm:text-base">
          Sections repliables pour la divulgation progressive. Basé sur la primitive Ark UI
          existante et conçu pour rester lisible dans les mises en page étroites.
        </p>
      </header>

      <div class="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] lg:gap-16">
        <div class="min-w-0 space-y-12">
          <section aria-labelledby="basic-heading">
            <div class="mb-4">
              <h2 id="basic-heading" class="text-sm font-semibold">Comportement par défaut</h2>
              <p class="mt-1 text-sm text-neutral-text-subtle">
                Un seul panneau ouvert · développé au départ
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
                  class="min-h-14 gap-4 py-4 text-sm font-medium text-neutral-text hover:text-neutral-text focus-visible:focus-ring motion-reduce:transition-none"
                >
                  <span class="flex min-w-0 items-center gap-3 text-left">
                    <span class="w-5 shrink-0 font-mono text-xs text-neutral-text"
                      >0{{ index + 1 }}</span
                    >
                    <span>{{ item.title }}</span>
                  </span>
                  <AccordionItemIndicator
                    class="size-4 shrink-0 text-neutral-text-subtle transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent
                  class="pb-5 pl-8 pr-8 text-sm leading-6 text-neutral-text-subtle"
                >
                  {{ item.body }}
                </AccordionItemContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section aria-labelledby="intent-heading">
            <div class="mb-4">
              <h2 id="intent-heading" class="text-sm font-semibold">Variantes d’intention</h2>
              <p class="mt-1 text-sm text-neutral-text-subtle">
                Les quatre intentions sémantiques existantes, avec la même API Accordéon.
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
                        'min-h-12 gap-3 py-2 text-sm font-medium focus-visible:focus-ring',
                        intentTextClasses[intent],
                      ]"
                    >
                      <span class="capitalize">Intention {{ intentLabels[intent] }}</span>
                      <AccordionItemIndicator
                        class="size-4 text-neutral-text-subtle transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                      />
                    </AccordionItemTrigger>
                    <AccordionItemContent class="pb-2 text-sm leading-6 text-neutral-text-subtle">
                      Style d’intention {{ intentLabels[intent] }} existant.
                    </AccordionItemContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </section>

          <section aria-labelledby="controlled-heading">
            <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="controlled-heading" class="text-sm font-semibold">État contrôlé</h2>
                <p class="mt-1 text-sm text-neutral-text-subtle">
                  Le parent détient et met à jour la valeur ouverte
                </p>
              </div>
              <p class="font-mono text-xs text-neutral-text-subtle" aria-live="polite">
                {{ controlledSummary }}
              </p>
            </div>
            <Accordion v-model="controlledValue" multiple collapsible class="flex-col">
              <AccordionItem
                value="retention"
                class="flex-col items-stretch border-y border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-14 gap-4 py-4 text-sm font-medium text-neutral-text focus-visible:focus-ring"
                >
                  <span>Politique de conservation</span>
                  <AccordionItemIndicator
                    class="size-4 text-neutral-text-subtle transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent class="pb-5 text-sm leading-6 text-neutral-text-subtle">
                  Conservez les données opérationnelles uniquement le temps utile aux enquêtes et au
                  reporting.
                </AccordionItemContent>
              </AccordionItem>
              <AccordionItem
                value="privacy"
                class="flex-col items-stretch border-b border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-14 gap-4 py-4 text-sm font-medium text-neutral-text focus-visible:focus-ring"
                >
                  <span>Contrôles de confidentialité</span>
                  <AccordionItemIndicator
                    class="size-4 text-neutral-text-subtle transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent class="pb-5 text-sm leading-6 text-neutral-text-subtle">
                  Passez en revue les règles d’accès et de traitement des données depuis une surface
                  de réglages unique et prévisible.
                </AccordionItemContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section aria-labelledby="orientation-heading">
            <div class="mb-4">
              <h2 id="orientation-heading" class="text-sm font-semibold">
                Orientation horizontale
              </h2>
              <p class="mt-1 text-sm text-neutral-text-subtle">
                Les éléments s’alignent côte à côte et restent utilisables au clavier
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
                  class="min-h-12 gap-3 py-2 text-left text-sm font-medium text-neutral-text focus-visible:focus-ring"
                >
                  <span class="min-w-0">{{ item.title }}</span>
                  <AccordionItemIndicator
                    class="size-4 shrink-0 text-neutral-text-subtle transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent class="pt-3 text-sm leading-6 text-neutral-text-subtle">
                  {{ item.body }}
                </AccordionItemContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>

        <aside class="min-w-0 space-y-10 lg:border-l lg:border-neutral-border-subtle lg:pl-8">
          <section aria-labelledby="disabled-heading">
            <div class="mb-4">
              <h2 id="disabled-heading" class="text-sm font-semibold">Élément désactivé</h2>
              <p class="mt-1 text-sm text-neutral-text-subtle">
                Les éléments indisponibles communiquent leur état et ne peuvent pas s’activer
              </p>
            </div>
            <Accordion collapsible class="flex-col">
              <AccordionItem
                value="available"
                class="flex-col items-stretch border-y border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-12 gap-3 py-3 text-sm font-medium text-neutral-text focus-visible:focus-ring"
                >
                  <span>Section disponible</span>
                  <AccordionItemIndicator class="size-4 text-neutral-text-subtle" />
                </AccordionItemTrigger>
                <AccordionItemContent class="pb-4 text-sm leading-6 text-neutral-text-subtle"
                  >Cette section peut être ouverte.</AccordionItemContent
                >
              </AccordionItem>
              <AccordionItem
                value="unavailable"
                disabled
                class="flex-col items-stretch border-b border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-12 gap-3 py-3 text-left text-sm font-medium text-neutral-text-subtle focus-visible:focus-ring"
                >
                  <span>Section indisponible</span>
                  <span class="text-xs font-normal">Désactivé</span>
                </AccordionItemTrigger>
                <AccordionItemContent>Non disponible</AccordionItemContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section aria-labelledby="provider-heading">
            <div class="mb-4">
              <h2 id="provider-heading" class="text-sm font-semibold">RootProvider</h2>
              <p class="mt-1 text-sm text-neutral-text-subtle">
                Contrôleur Ark externe transmis via la prop value existante
              </p>
            </div>
            <Accordion :value="externallyManaged" class="flex-col">
              <AccordionItem
                value="provider"
                class="flex-col items-stretch border-y border-neutral-border-subtle"
              >
                <AccordionItemTrigger
                  class="min-h-12 gap-3 py-3 text-sm font-medium text-neutral-text focus-visible:focus-ring"
                >
                  <span>Panneau géré par le fournisseur</span>
                  <AccordionItemIndicator
                    class="size-4 text-neutral-text-subtle transition-transform duration-200 data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
                </AccordionItemTrigger>
                <AccordionItemContent class="pb-4 text-sm leading-6 text-neutral-text-subtle"
                  >L’état appartient au contrôleur useAccordion d’Ark, en dehors du composant
                  racine.</AccordionItemContent
                >
                <AccordionItemContext v-slot="state">
                  <p class="mt-3 font-mono text-xs text-neutral-text-subtle" aria-live="polite">
                    Contexte : {{ state.expanded ? 'développé' : 'replié' }}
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
              class="text-xs font-medium uppercase tracking-wide text-neutral-text-subtle"
            >
              Notes d’interaction
            </h2>
            <ul class="mt-3 list-disc space-y-2 pl-4 text-sm leading-5 text-neutral-text-subtle">
              <li>Tab déplace le focus vers le déclencheur suivant.</li>
              <li>
                Les flèches déplacent entre les déclencheurs ; Origine et Fin atteignent les bornes.
              </li>
              <li>
                La préférence de réduction des animations supprime les transitions d’indicateur.
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  </main>
</template>
