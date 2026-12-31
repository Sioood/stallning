<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIDialog from '~ui/app/components/Dialog/index.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIFormTextarea from '~ui/app/components/Form/Textarea.vue'
import UISwitch from '~ui/app/components/Switch.vue'
import UITabs from '~ui/app/components/Tabs/index.vue'

type Section = 'profile' | 'notifications' | 'security'

const section = shallowRef<Section>('profile')
const fullName = shallowRef('Marie Dupont')
const bio = shallowRef('Designer produit chez Stallning.')
const emailNotifs = shallowRef(true)
const pushNotifs = shallowRef(true)
const marketingNotifs = shallowRef(false)
const saved = shallowRef(false)
const twoFactorEnabled = shallowRef(false)
const confirmOpen = shallowRef(false)
const deleted = shallowRef(false)

const navOptions = [
  { icon: 'tabler:user', label: 'Profil', value: 'profile' },
  { icon: 'tabler:bell', label: 'Notifications', value: 'notifications' },
  { icon: 'tabler:shield-lock', label: 'Sécurité', value: 'security' },
]

const silenceWarning = computed(() => !emailNotifs.value && !pushNotifs.value)

function saveProfile() {
  saved.value = true
}

function enableTwoFactor() {
  twoFactorEnabled.value = true
}

function confirmDelete() {
  deleted.value = true
  confirmOpen.value = false
}

watch([fullName, bio], () => {
  saved.value = false
})
</script>

<template>
  <main
    class="min-h-screen bg-neutral-bg text-neutral-text"
    aria-labelledby="account-settings-title"
  >
    <div class="mx-auto w-full max-w-5xl px-4 py-10 sm:px-7 md:px-8">
      <header class="mb-8">
        <h1 id="account-settings-title" class="txt-h4 text-neutral-text">Paramètres du compte</h1>
        <p class="txt-caption mt-1 text-neutral-text-subtle">
          Gérez votre profil, vos alertes et la sécurité du compte.
        </p>
      </header>

      <UITabs
        v-model="section"
        orientation="vertical"
        variant="pill-subtle"
        intent="neutral"
        size="md"
        :options="navOptions"
        :ui="{
          root: 'w-full flex-col gap-6 md:flex-row md:gap-8',
          list: 'w-full shrink-0 md:w-52',
          trigger: 'w-full justify-start',
          content: 'min-w-0 flex-1',
        }"
      >
        <template #content-profile>
          <UICardBase
            variant="subtle"
            intent="neutral"
            size="lg"
            :ui="{ body: 'flex w-full flex-col gap-5' }"
          >
            <div class="flex items-center justify-between gap-3">
              <h2 class="txt-label text-neutral-text">Profil public</h2>
              <UIBadge
                v-if="saved"
                role="status"
                label="Enregistré"
                intent="success"
                size="sm"
                variant="subtle"
              />
            </div>
            <UIFormInput
              id="account-full-name"
              v-model="fullName"
              label="Nom complet"
              aria-label="Nom complet"
              autocomplete="name"
            />
            <UIFormTextarea id="account-bio" v-model="bio" label="Bio" aria-label="Bio" :rows="4" />
            <UIButton intent="primary" class="self-start" @click="saveProfile"
              >Enregistrer</UIButton
            >
          </UICardBase>
        </template>

        <template #content-notifications>
          <UICardBase
            variant="subtle"
            intent="neutral"
            size="lg"
            :ui="{ body: 'flex w-full flex-col gap-5' }"
          >
            <h2 class="txt-label text-neutral-text">Préférences notifications</h2>
            <div class="flex flex-col gap-4">
              <UISwitch v-model="emailNotifs" label="Notifications e-mail" />
              <UISwitch v-model="pushNotifs" label="Notifications push" />
              <UISwitch v-model="marketingNotifs" label="Offres marketing" />
            </div>
            <UIAlert
              v-if="silenceWarning"
              intent="info"
              title="Canaux silencieux"
              description="Vous ne recevrez plus d’alertes transactionnelles push ou e-mail."
            />
          </UICardBase>
        </template>

        <template #content-security>
          <div class="flex w-full flex-col gap-6">
            <UICardBase
              variant="subtle"
              intent="neutral"
              size="lg"
              :ui="{ body: 'flex w-full flex-col gap-4' }"
            >
              <div class="flex items-center justify-between gap-3">
                <h2 class="txt-label text-neutral-text">Sécurité</h2>
                <UIBadge
                  v-if="twoFactorEnabled"
                  label="2FA activée"
                  intent="success"
                  size="sm"
                  variant="subtle"
                />
              </div>
              <p class="txt-caption text-neutral-text-subtle">
                Authentification à deux facteurs recommandée pour les comptes équipe.
              </p>
              <UIButton
                variant="subtle"
                intent="neutral"
                leading-icon="tabler:shield-check"
                class="self-start"
                :disabled="twoFactorEnabled"
                @click="enableTwoFactor"
              >
                {{ twoFactorEnabled ? '2FA activée' : 'Activer la 2FA' }}
              </UIButton>
            </UICardBase>

            <UICardBase
              variant="subtle"
              intent="neutral"
              size="lg"
              :ui="{ root: 'border-error-border-subtle', body: 'flex w-full flex-col gap-4' }"
            >
              <h2 class="txt-label text-error-text">Zone de danger</h2>
              <p class="txt-caption text-neutral-text-subtle">
                La suppression du compte est définitive. Exportez vos données avant.
              </p>
              <UIButton
                intent="error"
                variant="subtle"
                class="self-start"
                :disabled="deleted"
                @click="confirmOpen = true"
              >
                Supprimer mon compte
              </UIButton>
              <UIAlert
                v-if="deleted"
                intent="error"
                title="Compte marqué pour suppression"
                description="Dans une vraie app, un e-mail de confirmation serait envoyé."
              />
            </UICardBase>
          </div>
        </template>
      </UITabs>
    </div>

    <UIDialog
      v-model:open="confirmOpen"
      role="alertdialog"
      hide-trigger
      intent="neutral"
      size="sm"
      title="Supprimer le compte ?"
      description="Cette action est irréversible. Toutes les données seront perdues."
      :close-on-interact-outside="false"
      :show-close-trigger="false"
      :ui="{ body: 'hidden' }"
    >
      <template #footer>
        <UIButton variant="subtle" intent="neutral" @click="confirmOpen = false">
          Annuler
        </UIButton>
        <UIButton intent="error" @click="confirmDelete">Supprimer</UIButton>
      </template>
    </UIDialog>
  </main>
</template>
