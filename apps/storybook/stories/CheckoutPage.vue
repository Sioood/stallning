<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UILink from '~ui/app/components/Link.vue'

const quantity = shallowRef(1)
const email = shallowRef('lea.martin@exemple.fr')
const fullName = shallowRef('Léa Martin')
const address = shallowRef('18 rue des Lilas')
const postalCode = shallowRef('75011')
const city = shallowRef('Paris')
const cardNumber = shallowRef('4242 4242 4242 4242')
const expiry = shallowRef('08 / 28')
const cvc = shallowRef('123')
const promo = shallowRef('')
const appliedPromo = shallowRef(false)
const error = shallowRef('')
const complete = shallowRef(false)

const subtotal = computed(() => quantity.value * 48)
const discount = computed(() => (appliedPromo.value ? 8 : 0))
const total = computed(() => subtotal.value + 4 - discount.value)
const formattedTotal = computed(() => `${total.value.toFixed(2).replace('.', ',')} €`)

function changeQuantity(delta: number) {
  quantity.value = Math.max(1, Math.min(5, quantity.value + delta))
  complete.value = false
}

function applyPromo() {
  if (promo.value.trim().toLocaleUpperCase('fr-FR') === 'NORTHSTAR10') {
    appliedPromo.value = true
    error.value = ''
  } else {
    appliedPromo.value = false
    error.value = 'Ce code n’est pas valide. Essayez NORTHSTAR10.'
  }
}

function placeOrder() {
  error.value = ''
  if (
    !email.value.trim() ||
    !fullName.value.trim() ||
    !address.value.trim() ||
    !postalCode.value.trim() ||
    !city.value.trim()
  ) {
    error.value = 'Complétez vos coordonnées de livraison avant de continuer.'
    return
  }
  complete.value = true
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="checkout-title">
    <header class="border-b border-neutral-border bg-neutral-surface">
      <div
        class="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-7 lg:px-12"
      >
        <UILink
          to="#checkout-title"
          intent="neutral"
          variant="ghost"
          aria-label="Northstar, accueil"
          :ui="{
            root: 'inline-flex min-w-0 items-center gap-3 text-neutral-text no-underline hover:no-underline',
          }"
        >
          <span
            class="grid size-9 shrink-0 place-items-center rounded-sm bg-primary-fill txt-label text-primary-on-fill"
            aria-hidden="true"
            >N</span
          >
          <span class="truncate txt-label">Northstar</span>
        </UILink>
        <span class="shrink-0 txt-caption text-neutral-text-subtle"
          >Paiement sécurisé · <span aria-label="étape 2 sur 2">Étape 2/2</span></span
        >
      </div>
    </header>

    <div
      class="mx-auto grid w-full max-w-6xl gap-7 px-4 py-7 sm:px-7 sm:py-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12 lg:px-12"
    >
      <section class="min-w-0" aria-label="Coordonnées et paiement">
        <nav
          class="mb-6 flex items-center gap-2 txt-caption text-neutral-text-subtle"
          aria-label="Progression de commande"
        >
          <span class="text-success-text">Panier</span><span aria-hidden="true">/</span
          ><span aria-current="step" class="font-semibold text-neutral-text">Paiement</span>
        </nav>
        <h1 id="checkout-title" class="txt-h2 text-neutral-text">Finaliser la commande</h1>
        <p class="mt-2 txt-base text-neutral-text-subtle">
          Votre abonnement démarre dès la confirmation.
        </p>

        <form class="mt-7 flex flex-col gap-6" @submit.prevent="placeOrder">
          <UICardBase
            intent="neutral"
            variant="default"
            size="sm"
            :ui="{ body: 'flex flex-col gap-4 p-5 sm:p-6' }"
          >
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 class="txt-h5 text-neutral-text">Informations de contact</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Le reçu sera envoyé à cette adresse.
                </p>
              </div>
              <UIBadge intent="neutral" variant="subtle">1 · Contact</UIBadge>
            </div>
            <UIFormInput
              id="checkout-email"
              v-model="email"
              label="Adresse e-mail"
              aria-label="Adresse e-mail"
              name="email"
              type="email"
              autocomplete="email"
              required
            />
            <UIFormInput
              id="checkout-name"
              v-model="fullName"
              label="Nom complet"
              aria-label="Nom complet"
              name="name"
              autocomplete="name"
              required
            />
          </UICardBase>

          <UICardBase
            intent="neutral"
            variant="default"
            size="sm"
            :ui="{ body: 'flex flex-col gap-4 p-5 sm:p-6' }"
          >
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 class="txt-h5 text-neutral-text">Adresse de facturation</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Utilisée pour votre facture.
                </p>
              </div>
              <UIBadge intent="neutral" variant="subtle">2 · Adresse</UIBadge>
            </div>
            <UIFormInput
              id="checkout-address"
              v-model="address"
              label="Adresse"
              aria-label="Adresse"
              name="address"
              autocomplete="street-address"
              required
            />
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <UIFormInput
                id="checkout-postal"
                v-model="postalCode"
                label="Code postal"
                aria-label="Code postal"
                name="postal-code"
                autocomplete="postal-code"
                required
              />
              <UIFormInput
                id="checkout-city"
                v-model="city"
                label="Ville"
                aria-label="Ville"
                name="city"
                autocomplete="address-level2"
                required
              />
            </div>
          </UICardBase>

          <UICardBase
            intent="neutral"
            variant="default"
            size="sm"
            :ui="{ body: 'flex flex-col gap-4 p-5 sm:p-6' }"
          >
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 class="txt-h5 text-neutral-text">Moyen de paiement</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Vos données de paiement restent protégées.
                </p>
              </div>
              <UIBadge intent="success" variant="subtle">3 · Sécurisé</UIBadge>
            </div>
            <UIFormInput
              id="checkout-card"
              v-model="cardNumber"
              label="Numéro de carte"
              aria-label="Numéro de carte"
              name="cc-number"
              inputmode="numeric"
              autocomplete="cc-number"
              required
            />
            <div class="grid grid-cols-2 gap-4">
              <UIFormInput
                id="checkout-expiry"
                v-model="expiry"
                label="Expiration"
                aria-label="Expiration"
                name="cc-exp"
                autocomplete="cc-exp"
                required
              />
              <UIFormInput
                id="checkout-cvc"
                v-model="cvc"
                label="Code de sécurité"
                aria-label="Code de sécurité"
                name="cc-csc"
                inputmode="numeric"
                autocomplete="cc-csc"
                required
              />
            </div>
            <UIAlert
              intent="info"
              size="sm"
              title="Paiement de démonstration"
              description="Aucune transaction réelle ne sera effectuée."
            />
          </UICardBase>

          <UIAlert
            v-if="error"
            intent="error"
            title="Vérifiez votre commande"
            :description="error"
          />
          <UIAlert
            v-if="complete"
            intent="success"
            title="Commande confirmée"
            :description="`Commande confirmée pour ${email}. Total : ${formattedTotal}.`"
          />
          <UIButton class="w-full sm:w-auto sm:self-start" type="submit" intent="primary"
            >Confirmer et payer {{ formattedTotal }}</UIButton
          >
          <p class="txt-caption text-neutral-text-subtle">
            En confirmant, vous acceptez les conditions de vente et la politique de confidentialité.
          </p>
        </form>
      </section>

      <aside class="min-w-0 lg:pt-12" aria-label="Résumé de la commande">
        <UICardBase
          intent="neutral"
          variant="subtle"
          size="sm"
          class="lg:sticky lg:top-6"
          :ui="{ body: 'flex flex-col gap-5 p-5 sm:p-6' }"
        >
          <div class="flex items-center justify-between gap-3">
            <h2 class="txt-h5 text-neutral-text">Votre commande</h2>
            <UIBadge intent="neutral" variant="subtle">Renouvellement mensuel</UIBadge>
          </div>
          <div class="flex gap-3 border-b border-neutral-border pb-5">
            <div
              class="grid size-14 shrink-0 place-items-center rounded-sm bg-primary-surface txt-h5 text-primary-text"
              aria-hidden="true"
            >
              N
            </div>
            <div class="min-w-0 flex-1">
              <p class="txt-label text-neutral-text">Northstar Équipe</p>
              <p class="mt-1 txt-caption text-neutral-text-subtle">Collaboration sans limites</p>
              <p class="mt-2 txt-label text-neutral-text">48,00 € / mois</p>
            </div>
          </div>
          <div class="flex items-center justify-between gap-3">
            <span class="txt-label text-neutral-text">Quantité</span>
            <div class="flex items-center gap-2" role="group" aria-label="Quantité d’abonnements">
              <UIButton
                type="button"
                size="sm"
                intent="neutral"
                variant="subtle"
                aria-label="Réduire la quantité"
                :disabled="quantity <= 1"
                @click="changeQuantity(-1)"
                >−</UIButton
              >
              <span class="min-w-6 text-center txt-label" aria-live="polite">{{ quantity }}</span>
              <UIButton
                type="button"
                size="sm"
                intent="neutral"
                variant="subtle"
                aria-label="Augmenter la quantité"
                :disabled="quantity >= 5"
                @click="changeQuantity(1)"
                >+</UIButton
              >
            </div>
          </div>
          <div class="flex items-end gap-2" role="group" aria-label="Code promotionnel">
            <UIFormInput
              id="checkout-promo"
              v-model="promo"
              :ui="{ root: 'min-w-0 flex-1' }"
              label="Code promo"
              aria-label="Code promo"
              name="promo"
              placeholder="Ex. NORTHSTAR10"
              clearable
            />
            <UIButton type="button" size="sm" intent="neutral" variant="subtle" @click="applyPromo"
              >Appliquer</UIButton
            >
          </div>
          <p v-if="appliedPromo" class="txt-caption text-success-text" role="status">
            Code appliqué : −8,00 €
          </p>
          <dl class="flex flex-col gap-3 border-t border-neutral-border pt-4 txt-caption">
            <div class="flex justify-between gap-3">
              <dt class="text-neutral-text-subtle">Sous-total</dt>
              <dd class="text-neutral-text">{{ subtotal.toFixed(2).replace('.', ',') }} €</dd>
            </div>
            <div class="flex justify-between gap-3">
              <dt class="text-neutral-text-subtle">Frais de service</dt>
              <dd class="text-neutral-text">4,00 €</dd>
            </div>
            <div v-if="discount" class="flex justify-between gap-3">
              <dt class="text-neutral-text-subtle">Réduction</dt>
              <dd class="text-success-text">−{{ discount.toFixed(2).replace('.', ',') }} €</dd>
            </div>
          </dl>
          <div
            class="flex items-baseline justify-between gap-3 border-t border-neutral-border pt-4"
          >
            <span class="txt-label text-neutral-text">Total aujourd’hui</span
            ><span class="txt-h4 text-neutral-text">{{ formattedTotal }}</span>
          </div>
          <p class="txt-caption text-neutral-text-subtle">
            Puis {{ (quantity * 48).toFixed(2).replace('.', ',') }} € / mois, résiliable à tout
            moment.
          </p>
        </UICardBase>
      </aside>
    </div>
  </main>
</template>
