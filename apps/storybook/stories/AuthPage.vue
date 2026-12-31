<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormCheckbox from '~ui/app/components/Form/Checkbox.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIFormPinInput from '~ui/app/components/Form/PinInput.vue'
import UILink from '~ui/app/components/Link.vue'
import UISegmentGroup from '~ui/app/components/SegmentGroup/index.vue'

type AuthMode = 'sign-in' | 'create-account'
type AuthStep = 'form' | 'otp' | 'success'

const props = withDefaults(defineProps<{ requireOtp?: boolean }>(), { requireOtp: false })

const step = shallowRef<AuthStep>('form')
const mode = shallowRef<AuthMode>('sign-in')
const email = shallowRef('camille@northstar.studio')
const password = shallowRef('northstar-demo')
const remember = shallowRef(true)
const otp = shallowRef('')
const notice = shallowRef('')
const error = shallowRef('')
const busy = shallowRef(false)
const otpComplete = computed(() => /^\d{4}$/.test(otp.value))
const heading = computed(() => {
  if (step.value === 'otp') return 'Vérification'
  if (step.value === 'success') return 'Connexion réussie'
  return mode.value === 'sign-in' ? 'Ravi de vous revoir' : 'Créer un compte'
})
const description = computed(() => {
  if (step.value === 'otp') {
    return `Un code à 4 chiffres a été envoyé à ${email.value.trim()}.`
  }
  if (step.value === 'success') return 'Vous êtes prêt à continuer.'
  return 'Accédez à votre espace de travail sécurisé.'
})
const successNotice = computed(() => `Bienvenue, ${email.value.trim()}.`)
const submitLabel = computed(() => (mode.value === 'sign-in' ? 'Se connecter' : 'Créer mon compte'))
const pinTranslations = {
  inputLabel: (index: number, length: number) =>
    `Chiffre ${index + 1} sur ${length} du code de vérification`,
}

function setMode(nextMode: AuthMode) {
  mode.value = nextMode
  notice.value = ''
  error.value = ''
}

function submitAuth() {
  error.value = ''
  notice.value = ''
  if (!email.value.trim() || !password.value) {
    error.value = 'Renseignez votre adresse e-mail et votre mot de passe.'
    return
  }
  busy.value = true
  if (props.requireOtp && mode.value === 'sign-in') {
    otp.value = ''
    step.value = 'otp'
    busy.value = false
    return
  }
  notice.value =
    mode.value === 'sign-in'
      ? `Connexion de démonstration prête pour ${email.value.trim()}.`
      : `Votre espace de démonstration est prêt pour ${email.value.trim()}.`
  busy.value = false
}

function validateOtp() {
  if (!otpComplete.value) return
  error.value = ''
  step.value = 'success'
}

function backToSignIn() {
  step.value = 'form'
  otp.value = ''
  error.value = ''
  notice.value = ''
}

function resetFlow() {
  step.value = 'form'
  otp.value = ''
  error.value = ''
  notice.value = ''
}

function sendResetLink() {
  error.value = ''
  if (!email.value.trim()) {
    error.value = 'Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.'
    return
  }
  notice.value = `Un lien de réinitialisation sera envoyé à ${email.value.trim()}.`
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="auth-title">
    <div
      class="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-8 px-4 py-8 sm:px-7 lg:grid-cols-[minmax(0,1fr)_minmax(380px,0.9fr)] lg:gap-16 lg:px-12"
    >
      <section class="mx-auto w-full max-w-lg lg:mx-0" aria-label="Présentation de Northstar">
        <UILink
          to="#auth-title"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'inline-flex items-center gap-3 text-neutral-text no-underline hover:no-underline',
          }"
        >
          <span
            class="grid size-10 place-items-center rounded-sm bg-primary-fill txt-label text-primary-on-fill"
            aria-hidden="true"
            >N</span
          >
          <span class="txt-label">Northstar</span>
        </UILink>
        <div class="mt-12 sm:mt-16">
          <UIBadge intent="success" variant="subtle">Espace sécurisé</UIBadge>
          <h1 id="auth-title" class="mt-5 txt-h1 text-neutral-text">
            Le travail d’équipe, en pleine clarté.
          </h1>
          <p class="mt-4 max-w-md txt-base text-neutral-text-subtle">
            Retrouvez vos projets, vos décisions et votre équipe dans un seul espace de travail.
          </p>
        </div>
        <UICardBase
          intent="neutral"
          variant="subtle"
          size="sm"
          class="mt-9"
          :ui="{ body: 'p-5 sm:p-6' }"
        >
          <p class="txt-label text-neutral-text">
            « On retrouve le contexte en quelques secondes, même quand les projets s’accélèrent. »
          </p>
          <p class="mt-4 txt-caption text-neutral-text-subtle">
            Camille Durand · Responsable produit, Northstar Studio
          </p>
        </UICardBase>
        <p class="mt-8 txt-caption text-neutral-text-subtle">
          Chiffrement en transit et contrôle des accès pour votre équipe.
        </p>
      </section>

      <section class="mx-auto w-full max-w-md" aria-label="Authentification">
        <UICardBase intent="neutral" variant="default" size="sm" :ui="{ body: 'p-5 sm:p-8' }">
          <div class="mb-6">
            <p class="txt-caption font-semibold uppercase tracking-wide text-neutral-text-subtle">
              Northstar Studio
            </p>
            <h2 class="mt-2 txt-h3 text-neutral-text">{{ heading }}</h2>
            <p class="mt-2 txt-caption text-neutral-text-subtle">
              {{ description }}
            </p>
          </div>
          <template v-if="step === 'form'">
            <UISegmentGroup
              :model-value="mode"
              class="mb-6"
              full-width
              variant="pill"
              aria-label="Type d’authentification"
              :options="[
                { label: 'Connexion', value: 'sign-in' },
                { label: 'Créer un compte', value: 'create-account' },
              ]"
              @value-change="setMode($event.value as AuthMode)"
            />
            <form class="flex flex-col gap-4" @submit.prevent="submitAuth">
              <UIFormInput
                id="auth-email"
                v-model="email"
                label="Adresse e-mail"
                aria-label="Adresse e-mail"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="vous@exemple.fr"
                required
              />
              <div>
                <UIFormInput
                  id="auth-password"
                  v-model="password"
                  label="Mot de passe"
                  aria-label="Mot de passe"
                  name="password"
                  type="password"
                  autocomplete="current-password"
                  placeholder="Au moins 8 caractères"
                  required
                  minlength="8"
                />
                <UIButton
                  v-if="mode === 'sign-in'"
                  type="button"
                  size="sm"
                  class="mt-2"
                  variant="ghost"
                  intent="primary"
                  @click="sendResetLink"
                >
                  Mot de passe oublié ?
                </UIButton>
              </div>
              <UIFormCheckbox
                v-if="mode === 'sign-in'"
                id="auth-remember"
                v-model="remember"
                name="remember"
                label="Rester connecté sur cet appareil"
                size="sm"
              />
              <UIAlert
                v-if="error"
                intent="error"
                title="Vérifiez vos informations"
                :description="error"
              />
              <UIAlert
                v-if="notice"
                intent="success"
                title="Étape enregistrée"
                :description="notice"
                closable
              />
              <UIButton class="mt-1 w-full" type="submit" intent="primary" :disabled="busy">{{
                busy ? 'Veuillez patienter…' : submitLabel
              }}</UIButton>
            </form>
            <div class="my-6 flex items-center gap-3" aria-hidden="true">
              <span class="h-px flex-1 bg-neutral-border"></span
              ><span class="txt-caption text-neutral-text-subtle">ou</span
              ><span class="h-px flex-1 bg-neutral-border"></span>
            </div>
            <UIButton
              type="button"
              class="w-full"
              intent="neutral"
              variant="subtle"
              @click="notice = 'La connexion avec Google est disponible dans cette démonstration.'"
              >Continuer avec Google</UIButton
            >
            <p class="mt-5 text-center txt-caption text-neutral-text-subtle">
              En continuant, vous acceptez nos
              <UILink to="#conditions" intent="primary" class="inline-block py-1"
                >conditions d’utilisation</UILink
              >.
            </p>
          </template>
          <form
            v-else-if="step === 'otp'"
            class="flex flex-col gap-4"
            @submit.prevent="validateOtp"
          >
            <UIFormPinInput
              id="auth-otp"
              v-model="otp"
              label="Code de vérification"
              :count="4"
              :translations="pinTranslations"
              :otp="true"
            />
            <UIButton class="mt-1 w-full" type="submit" intent="primary" :disabled="!otpComplete">
              Valider
            </UIButton>
            <UIButton
              type="button"
              class="w-full"
              variant="subtle"
              intent="neutral"
              @click="backToSignIn"
            >
              Retour
            </UIButton>
          </form>
          <div v-else class="flex flex-col gap-4">
            <UIAlert intent="success" title="Session ouverte" :description="successNotice" />
            <UIButton type="button" class="mt-1 w-full" intent="primary" @click="resetFlow">
              Recommencer
            </UIButton>
          </div>
        </UICardBase>
        <p class="mt-5 text-center txt-caption text-neutral-text-subtle">
          Besoin d’aide ?
          <UILink to="mailto:aide@northstar.studio" intent="primary" class="inline-block py-1"
            >Contactez notre équipe</UILink
          >
        </p>
      </section>
    </div>
  </main>
</template>
