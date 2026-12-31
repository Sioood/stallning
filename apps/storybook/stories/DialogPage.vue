<script setup lang="ts">
import { useDialog } from '@ark-ui/vue/dialog'
import { shallowRef, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIDialog from '~ui/app/components/Dialog/index.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIFormTextarea from '~ui/app/components/Form/Textarea.vue'

const { t } = useI18n()

const controlledOpen = shallowRef(false)
const activeProduct = shallowRef<string | null>(null)
const finalFocusButton = useTemplateRef<InstanceType<typeof UIButton>>('finalFocusButton')
const searchInput = useTemplateRef<InstanceType<typeof UIFormInput>>('searchInput')
const providerDialog = useDialog({ defaultOpen: false })
const workspaceName = shallowRef('Espace de travail Northstar')
const workspaceSummary = shallowRef('Opérations produit')
const projectSearch = shallowRef('')

function getFinalFocusButton() {
  return finalFocusButton.value?.getControlElement() ?? null
}

function getSearchInput() {
  return searchInput.value?.getControlElement() ?? null
}

const intents = ['neutral', 'primary', 'secondary', 'accent'] as const
const intentLabels = {
  accent: 'accent',
  neutral: 'neutre',
  primary: 'primaire',
  secondary: 'secondaire',
} as const
const sizes = ['sm', 'md', 'lg', 'full'] as const
const products = {
  chaussures: {
    description: 'Chaussures de trail légères et adhérentes.',
    name: 'Chaussures de trail',
    price: '120 €',
  },
  sac: {
    description: 'Sac à dos de 30 L avec poche d’hydratation.',
    name: 'Sac de randonnée',
    price: '180 €',
  },
  veste: {
    description: 'Coque imperméable pour les conditions alpines.',
    name: 'Veste imperméable',
    price: '240 €',
  },
} as const
</script>

<template>
  <main class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 md:px-8">
    <header class="flex flex-col gap-2 border-b border-neutral-border pb-6">
      <p class="txt-label text-neutral-text-subtle">UI / Dialogue</p>
      <h1 class="txt-h2 text-neutral-text">Des décisions claires, un contexte maîtrisé</h1>
      <p class="txt-base max-w-2xl text-neutral-text-subtle">
        Un parcours de paramètres de projet présente le composant Dialog en contexte, avec des
        exemples ciblés pour la confirmation, les tailles, le défilement et le contrôle
        programmatique.
      </p>
    </header>

    <section class="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <UICardBase
        intent="neutral"
        variant="default"
        size="md"
        :ui="{ body: 'flex flex-col gap-6 p-5' }"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="flex flex-col gap-1">
            <h2 class="txt-h4 text-neutral-text">Espace de travail Northstar</h2>
            <p class="txt-base text-neutral-text-subtle">
              Opérations produit · Mis à jour à l’instant
            </p>
          </div>
          <UIBadge intent="neutral" label="Privé" size="sm" variant="subtle" />
        </div>
        <div class="grid gap-4 border-y border-neutral-border py-4 sm:grid-cols-3">
          <div>
            <p class="txt-caption text-neutral-text-subtle">Membres</p>
            <p class="txt-h5 text-neutral-text">12 personnes</p>
          </div>
          <div>
            <p class="txt-caption text-neutral-text-subtle">Visibilité</p>
            <p class="txt-h5 text-neutral-text">Sur invitation</p>
          </div>
          <div>
            <p class="txt-caption text-neutral-text-subtle">Région</p>
            <p class="txt-h5 text-neutral-text">Europe</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <UIDialog
            title="Modifier les paramètres de l’espace de travail"
            description="Mettez à jour les informations que votre équipe utilise pour identifier cet espace de travail."
            size="md"
          >
            <template #trigger>
              <UIButton type="button" intent="primary">Modifier le projet</UIButton>
            </template>
            <template #default>
              <div class="flex flex-col gap-4">
                <UIFormInput
                  id="workspace-name"
                  v-model="workspaceName"
                  label="Nom de l’espace de travail"
                  aria-label="Nom de l’espace de travail"
                />
                <UIFormTextarea
                  id="workspace-summary"
                  v-model="workspaceSummary"
                  label="Description courte"
                  aria-label="Description courte"
                  :rows="3"
                />
                <p class="txt-caption text-neutral-text-subtle">
                  Les modifications sont visibles par toutes les personnes ayant accès à l’espace de
                  travail.
                </p>
              </div>
            </template>
            <template #footer="{ dialog }">
              <div class="flex flex-wrap justify-end gap-2">
                <UIButton
                  type="button"
                  variant="subtle"
                  intent="neutral"
                  @click="dialog.setOpen(false)"
                  >Annuler</UIButton
                >
                <UIButton type="button" intent="primary" @click="dialog.setOpen(false)"
                  >Enregistrer les modifications</UIButton
                >
              </div>
            </template>
          </UIDialog>

          <UIDialog
            role="alertdialog"
            title="Archiver cet espace de travail ?"
            description="Les membres perdront l’accès, mais un propriétaire pourra le restaurer ultérieurement."
            intent="accent"
            :close-on-interact-outside="false"
          >
            <template #trigger>
              <UIButton type="button" variant="subtle" intent="neutral"
                >Archiver l’espace de travail</UIButton
              >
            </template>
            <template #default>
              <p class="txt-base text-neutral-text">
                L’espace de travail et ses projets seront déplacés dans votre liste d’archives.
              </p>
            </template>
            <template #footer="{ dialog }">
              <div class="flex flex-wrap justify-end gap-2">
                <UIButton
                  type="button"
                  variant="subtle"
                  intent="neutral"
                  @click="dialog.setOpen(false)"
                  >Conserver l’espace de travail</UIButton
                >
                <UIButton type="button" intent="accent" @click="dialog.setOpen(false)"
                  >Archiver</UIButton
                >
              </div>
            </template>
          </UIDialog>
        </div>
      </UICardBase>

      <UICardBase
        intent="neutral"
        variant="default"
        size="md"
        :ui="{ body: 'flex flex-col gap-4 p-5' }"
      >
        <h2 class="txt-h5 text-neutral-text">Comportement du composant</h2>
        <ul class="flex flex-col gap-3 txt-base text-neutral-text-subtle">
          <li>Superposition modale avec confinement du focus et fermeture par Échap.</li>
          <li>Restauration du focus sur le contrôle d’origine après fermeture.</li>
          <li>Titre et description sémantiques annoncés par les technologies d’assistance.</li>
        </ul>
        <UIDialog
          title="Rechercher des projets"
          description="Recherchez les projets disponibles dans cet espace de travail."
          :initial-focus-el="getSearchInput"
          size="sm"
        >
          <template #trigger>
            <UIButton type="button" variant="subtle" intent="neutral"
              >Rechercher des projets</UIButton
            >
          </template>
          <template #default>
            <UIFormInput
              id="project-search"
              ref="searchInput"
              v-model="projectSearch"
              label="Nom du projet"
              aria-label="Nom du projet"
              placeholder="Essayez Atlas"
            />
          </template>
        </UIDialog>
        <div class="flex flex-wrap items-center gap-2">
          <UIDialog
            title="Destination du focus"
            description="La cible du focus se trouve en dehors du dialogue."
            :final-focus-el="getFinalFocusButton"
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" intent="neutral"
                >Ouvrir l’exemple de focus</UIButton
              ></template
            >
            <template #default
              ><p class="txt-base text-neutral-text">
                Fermez ce dialogue : le focus revient sur l’action désignée.
              </p></template
            >
          </UIDialog>
          <UIButton
            ref="finalFocusButton"
            type="button"
            variant="subtle"
            intent="neutral"
            text="Destination du focus"
          />
        </div>
      </UICardBase>
    </section>

    <section class="flex flex-col gap-4 border-t border-neutral-border pt-6">
      <div>
        <h2 class="txt-h4 text-neutral-text">Intention et taille</h2>
        <p class="txt-base text-neutral-text-subtle">
          Les surfaces sémantiques et les largeurs maximales responsives s’adaptent à la variante
          sélectionnée.
        </p>
      </div>
      <div class="grid gap-5 md:grid-cols-2">
        <div class="flex flex-wrap gap-2">
          <UIDialog
            v-for="intent in intents"
            :key="intent"
            :intent
            :title="`Intention ${intentLabels[intent]}`"
            description="L’intention modifie la surface sémantique et les couleurs du titre."
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" :intent>{{
                intentLabels[intent]
              }}</UIButton></template
            >
            <template #default
              ><p class="txt-base text-neutral-text">
                Le dialogue reste lisible dans les thèmes clair et sombre.
              </p></template
            >
          </UIDialog>
        </div>
        <div class="flex flex-wrap gap-2">
          <UIDialog
            v-for="size in sizes"
            :key="size"
            :size
            :title="`Taille : ${size}`"
            description="La largeur du contenu suit la taille sélectionnée."
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" intent="neutral">{{
                size
              }}</UIButton></template
            >
            <template #default
              ><p class="txt-base text-neutral-text">
                Sur les écrans étroits, le dialogue est contraint à la fenêtre avec des marges
                constantes.
              </p></template
            >
          </UIDialog>
        </div>
      </div>
    </section>

    <section class="grid gap-8 border-t border-neutral-border pt-6 lg:grid-cols-2">
      <div class="flex flex-col gap-3">
        <h2 class="txt-h4 text-neutral-text">Comportement de défilement</h2>
        <p class="txt-base text-neutral-text-subtle">
          Choisissez un corps fixe avec défilement interne ou laissez le dialogue défiler avec la
          page.
        </p>
        <div class="flex flex-wrap gap-2">
          <UIDialog
            title="Activité du projet"
            description="Le corps défile tandis que l’en-tête et les actions restent en place."
            scroll-behavior="inside"
            size="sm"
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" intent="neutral"
                >Défilement interne</UIButton
              ></template
            >
            <template #default
              ><ol class="flex flex-col gap-3">
                <li
                  v-for="item in 12"
                  :key="item"
                  class="border-b border-neutral-border pb-3 txt-base text-neutral-text"
                >
                  Mise à jour {{ item }} — jalons du projet et activité des membres.
                </li>
              </ol></template
            >
          </UIDialog>
          <UIDialog
            title="Demande de revue"
            description="Le positionneur défile pour les formulaires longs."
            scroll-behavior="outside"
            size="sm"
          >
            <template #trigger
              ><UIButton type="button" variant="subtle" intent="neutral"
                >Défilement externe</UIButton
              ></template
            >
            <template #default
              ><div class="flex flex-col gap-3">
                <UIFormInput
                  v-for="item in 8"
                  :key="item"
                  :id="`review-field-${item}`"
                  :label="`Champ de revue ${item}`"
                  :aria-label="`Champ de revue ${item}`"
                /></div
            ></template>
          </UIDialog>
        </div>
      </div>
      <div class="flex flex-col gap-3">
        <h2 class="txt-h4 text-neutral-text">Contrôle et contexte de déclenchement</h2>
        <p class="txt-base text-neutral-text-subtle">
          Utilisez v-model pour un état détenu par le parent, plusieurs valeurs de déclencheur pour
          un contenu contextuel, ou le RootProvider d’Ark.
        </p>
        <div class="flex flex-wrap gap-2">
          <UIButton type="button" variant="subtle" intent="neutral" @click="controlledOpen = true"
            >Ouvrir le dialogue contrôlé</UIButton
          >
          <UIButton
            type="button"
            variant="subtle"
            intent="neutral"
            @click="providerDialog.setOpen(true)"
            >Ouvrir le dialogue fournisseur</UIButton
          >
        </div>
        <p class="txt-caption text-neutral-text-subtle">
          État contrôlé : {{ controlledOpen ? 'ouvert' : 'fermé' }}
        </p>
        <UIDialog
          v-model:open="controlledOpen"
          :hide-trigger="true"
          title="Dialogue contrôlé"
          description="La page détient l’état d’ouverture de ce dialogue."
        >
          <template #default
            ><p class="txt-base text-neutral-text">
              Ce dialogue peut être fermé depuis son pied de page ou par les contrôles parentaux.
            </p></template
          >
          <template #footer="{ dialog }"
            ><div class="flex justify-end">
              <UIButton type="button" intent="primary" @click="dialog.setOpen(false)">{{
                t('close')
              }}</UIButton>
            </div></template
          >
        </UIDialog>
        <UIDialog
          :value="providerDialog"
          :hide-trigger="true"
          title="Dialogue fournisseur"
          description="Cette instance est contrôlée via useDialog()."
        >
          <template #default
            ><p class="txt-base text-neutral-text">
              Le RootProvider d’Ark conserve son propre propriétaire d’état.
            </p></template
          >
          <template #footer="{ dialog }"
            ><div class="flex justify-end">
              <UIButton type="button" intent="primary" @click="dialog.setOpen(false)">{{
                t('close')
              }}</UIButton>
            </div></template
          >
        </UIDialog>
        <UIDialog
          :trigger-value="activeProduct"
          title="Détails du produit"
          description="L’action sélectionnée détermine le contenu du dialogue."
          @trigger-value-change="activeProduct = $event.value"
        >
          <template #triggers="{ trigger: Trigger }">
            <div class="flex flex-wrap gap-2">
              <component
                :is="Trigger"
                v-for="product in Object.keys(products)"
                :key="product"
                :value="product"
                as-child
                ><UIButton type="button" class="capitalize" variant="subtle" intent="neutral">{{
                  product
                }}</UIButton></component
              >
            </div>
          </template>
          <template #default>
            <div v-if="activeProduct" class="flex flex-col gap-2">
              <h3 class="txt-h5 text-neutral-text">
                {{ products[activeProduct as keyof typeof products].name }}
              </h3>
              <p class="txt-label text-primary-text">
                {{ products[activeProduct as keyof typeof products].price }}
              </p>
              <p class="txt-base text-neutral-text">
                {{ products[activeProduct as keyof typeof products].description }}
              </p>
            </div>
          </template>
        </UIDialog>
      </div>
    </section>
    <section class="grid gap-6 border-t border-neutral-border pt-6 md:grid-cols-2">
      <div class="flex flex-col gap-3">
        <h2 class="txt-h4 text-neutral-text">Panneau non modal</h2>
        <p class="txt-base text-neutral-text-subtle">
          Utilisez un dialogue non modal lorsque l’espace de travail environnant doit rester
          interactif.
        </p>
        <UIDialog
          title="Note rapide"
          description="Ce panneau ne piège pas le focus et n’empêche pas l’interaction avec la page."
          :modal="false"
          size="sm"
        >
          <template #trigger>
            <UIButton type="button" variant="subtle" intent="neutral"
              >Ouvrir la note rapide</UIButton
            >
          </template>
          <template #default
            ><p class="txt-base text-neutral-text">
              Vous pouvez toujours interagir avec l’espace de travail derrière ce panneau.
            </p></template
          >
        </UIDialog>
      </div>
      <div class="flex flex-col gap-3">
        <h2 class="txt-h4 text-neutral-text">Décision imbriquée</h2>
        <p class="txt-base text-neutral-text-subtle">
          Les dialogues imbriqués s’empilent au-dessus de la tâche en cours et rendent le focus à
          leur parent.
        </p>
        <UIDialog
          title="Actions du projet"
          description="Choisissez une action pour ce projet."
          size="sm"
        >
          <template #trigger>
            <UIButton type="button" variant="subtle" intent="neutral"
              >Ouvrir les actions du projet</UIButton
            >
          </template>
          <template #default>
            <p class="mb-3 txt-base text-neutral-text">
              Archivez le projet ou consultez ses détails.
            </p>
            <UIDialog
              title="Archiver le projet ?"
              description="Cette action peut être annulée par un propriétaire de l’espace de travail."
              intent="accent"
              size="sm"
              role="alertdialog"
              :close-on-interact-outside="false"
            >
              <template #trigger>
                <UIButton type="button" variant="subtle" intent="accent"
                  >Archiver le projet</UIButton
                >
              </template>
              <template #default
                ><p class="txt-base text-neutral-text">
                  Les membres du projet perdront l’accès jusqu’à sa restauration.
                </p></template
              >
              <template #footer="{ dialog }">
                <div class="flex justify-end gap-2">
                  <UIButton
                    type="button"
                    variant="subtle"
                    intent="neutral"
                    @click="dialog.setOpen(false)"
                    >Annuler</UIButton
                  >
                  <UIButton type="button" intent="accent" @click="dialog.setOpen(false)"
                    >Archiver</UIButton
                  >
                </div>
              </template>
            </UIDialog>
          </template>
        </UIDialog>
      </div>
    </section>
  </main>
</template>
