<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIAvatar from '~ui/app/components/Avatar/index.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIDialog from '~ui/app/components/Dialog/index.vue'
import UIFormCheckbox from '~ui/app/components/Form/Checkbox.vue'
import UIFormInput from '~ui/app/components/Form/Input.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import UILink from '~ui/app/components/Link.vue'

type NoticeTone = 'error' | 'success'
interface Notice {
  message: string
  tone: NoticeTone
}

const code = shallowRef('')
const codeNotice = shallowRef<Notice | null>(null)
const shareEmail = shallowRef('')
const inviteNotice = shallowRef<Notice | null>(null)
const profileName = shallowRef('Camille Durand')
const profileEmail = shallowRef('camille@atelier.fr')
const profileTitle = shallowRef('Direction produit')
const profileNotice = shallowRef('')
const linkCopied = shallowRef(false)
const deleteOpen = shallowRef(false)
const deleted = shallowRef(false)
const digest = shallowRef(true)
const directoryFilter = shallowRef('')
const roleOptions = [
  { label: 'Propriétaire', value: 'Propriétaire' },
  { label: 'Admin', value: 'Admin' },
  { label: 'Éditeur', value: 'Éditeur' },
  { label: 'Lecteur', value: 'Lecteur' },
]
const members = shallowRef([
  { email: 'camille@atelier.fr', initials: 'CD', name: 'Camille Durand', role: 'Propriétaire' },
  { email: 'nicolas@atelier.fr', initials: 'NB', name: 'Nicolas Bernard', role: 'Admin' },
  { email: 'lea@atelier.fr', initials: 'LR', name: 'Léa Roux', role: 'Éditeur' },
  { email: 'amir@atelier.fr', initials: 'AH', name: 'Amir Haddad', role: 'Lecteur' },
])
const visibleMembers = computed(() => {
  const query = directoryFilter.value.trim().toLocaleLowerCase('fr-FR')
  return members.value.filter((member) =>
    `${member.name} ${member.email}`.toLocaleLowerCase('fr-FR').includes(query),
  )
})

function verifyCode() {
  codeNotice.value = /^\d{6}$/.test(code.value)
    ? { message: 'Code vérifié. Votre compte est sécurisé.', tone: 'success' }
    : { message: 'Saisissez les 6 chiffres du code.', tone: 'error' }
}

function inviteMember() {
  const email = shareEmail.value.trim()
  if (!email || !email.includes('@')) {
    inviteNotice.value = { message: 'Saisissez une adresse e-mail valide.', tone: 'error' }
    return
  }
  inviteNotice.value = { message: `Invitation prête pour ${email}.`, tone: 'success' }
  shareEmail.value = ''
}

function saveProfile() {
  profileNotice.value = 'Profil enregistré localement.'
}

function updateRole(email: string, role: string) {
  members.value = members.value.map((member) =>
    member.email === email ? { ...member, role } : member,
  )
}

function confirmDelete() {
  deleted.value = true
  deleteOpen.value = false
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text" aria-labelledby="page-title">
    <header class="border-b border-neutral-border-subtle bg-neutral-surface">
      <div
        class="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-7 lg:px-10"
      >
        <UILink
          to="#page-title"
          intent="neutral"
          variant="ghost"
          aria-label="Atelier, accueil"
          :ui="{
            root: 'flex items-center gap-3 text-neutral-text no-underline hover:no-underline',
          }"
        >
          <span
            class="grid size-9 place-items-center rounded-sm bg-primary-fill txt-label text-primary-on-fill"
            aria-hidden="true"
            >A/</span
          >
          <span class="txt-label">Atelier</span>
        </UILink>
        <nav aria-label="Fil d’Ariane" class="hidden text-xs text-neutral-text-subtle sm:block">
          Espace / <span class="text-neutral-text">Compte & accès</span>
        </nav>
        <div class="flex items-center gap-2">
          <span class="hidden text-right sm:block"
            ><span class="block txt-caption font-medium">Camille Durand</span
            ><span class="block txt-caption text-neutral-text-subtle">Propriétaire</span></span
          >
          <UIAvatar
            name="Camille Durand"
            letters-only
            size="sm"
            aria-label="Profil de Camille Durand"
          />
        </div>
      </div>
    </header>

    <div class="mx-auto max-w-7xl px-4 py-7 sm:px-7 sm:py-10 lg:px-10">
      <div class="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="txt-caption font-semibold uppercase tracking-[.14em] text-primary-text">
            Préférences de l’espace
          </p>
          <h1 id="page-title" class="mt-2 txt-h1">Compte & accès</h1>
          <p class="mt-2 max-w-2xl txt-base text-neutral-text-subtle">
            Votre profil, vos méthodes de vérification et les personnes qui peuvent rejoindre
            Atelier.
          </p>
        </div>
        <UIBadge intent="success" variant="subtle">Espace protégé</UIBadge>
      </div>

      <div class="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12">
        <UICardBase intent="neutral" :ui="{ root: 'min-w-0 xl:col-span-5', body: 'p-5 sm:p-6' }">
          <section aria-labelledby="profile-title">
            <div class="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 id="profile-title" class="txt-h3">Profil utilisateur</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Visible par les membres de l’équipe.
                </p>
              </div>
              <UIAvatar
                name="Camille Durand"
                letters-only
                size="lg"
                aria-label="Photo de profil de Camille Durand"
              />
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <UIFormInput
                id="profile-name"
                v-model="profileName"
                label="Nom complet"
                aria-label="Nom complet"
                autocomplete="name"
              />
              <UIFormInput
                id="profile-email"
                v-model="profileEmail"
                label="Adresse e-mail"
                aria-label="Adresse e-mail"
                type="email"
                autocomplete="email"
              />
              <UIFormInput
                id="profile-title-field"
                v-model="profileTitle"
                label="Fonction"
                aria-label="Fonction"
                :ui="{ root: 'sm:col-span-2' }"
              />
            </div>
            <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
              <UIFormCheckbox
                v-model="digest"
                id="account-digest"
                label="Recevoir le résumé hebdomadaire"
                size="sm"
              />
              <UIButton size="sm" @click="saveProfile">Enregistrer le profil</UIButton>
            </div>
            <p v-if="profileNotice" class="mt-3 txt-caption text-success-text" role="status">
              {{ profileNotice }}
            </p>
          </section>
        </UICardBase>

        <UICardBase intent="neutral" :ui="{ root: 'min-w-0 xl:col-span-4', body: 'p-5 sm:p-6' }">
          <section aria-labelledby="verify-title">
            <div class="mb-5 flex items-start justify-between gap-3">
              <div>
                <h2 id="verify-title" class="txt-h3">Vérification en deux étapes</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Confirmez votre identité avec un code à usage unique.
                </p>
              </div>
              <UIBadge intent="success" variant="subtle">Activée</UIBadge>
            </div>
            <UICardBase intent="neutral" variant="subtle" size="sm" :ui="{ body: 'p-4' }">
              <p class="txt-label text-neutral-text">Un code a été envoyé</p>
              <p class="mt-1 txt-caption text-neutral-text-subtle">
                cam•••@atelier.fr · valable 10 minutes
              </p>
            </UICardBase>
            <form class="mt-4" @submit.prevent="verifyCode">
              <UIFormInput
                id="verification-code"
                v-model="code"
                label="Code de vérification à 6 chiffres"
                aria-label="Code de vérification à 6 chiffres"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="6"
                placeholder="000000"
              />
              <p class="mt-2 txt-caption text-neutral-text-subtle">
                Vous pouvez demander un nouveau code dans 00:28.
              </p>
              <UIButton class="mt-4 w-full" type="submit">Vérifier le code</UIButton>
              <p
                v-if="codeNotice"
                class="mt-3 txt-caption"
                :class="codeNotice.tone === 'success' ? 'text-success-text' : 'text-error-text'"
                role="status"
              >
                {{ codeNotice.message }}
              </p>
            </form>
          </section>
        </UICardBase>

        <UICardBase
          intent="neutral"
          :ui="{ root: 'min-w-0 md:col-span-2 xl:col-span-3', body: 'p-5 sm:p-6' }"
        >
          <section aria-labelledby="delete-title">
            <p class="txt-caption font-semibold uppercase tracking-wide text-error-text">
              Zone sensible
            </p>
            <h2 id="delete-title" class="mt-2 txt-h3">Supprimer le compte</h2>
            <p class="mt-2 txt-caption text-neutral-text-subtle">
              Cette action retire votre profil de l’espace et ne peut pas être annulée.
            </p>
            <UIAlert
              class="mt-5"
              intent="error"
              title="Projets partagés"
              description="Les projets partagés restent accessibles à l’équipe."
            />
            <UIDialog
              v-model:open="deleteOpen"
              role="alertdialog"
              intent="neutral"
              size="sm"
              title="Confirmer la suppression ?"
              :close-on-interact-outside="false"
              :show-close-trigger="false"
            >
              <template #trigger>
                <UIButton class="mt-5" intent="error" variant="subtle" :disabled="deleted">{{
                  deleted ? 'Compte supprimé' : 'Supprimer le compte'
                }}</UIButton>
              </template>
              <p class="txt-caption text-neutral-text-subtle">
                Vous serez déconnecté de cet espace.
              </p>
              <template #footer="{ dialog }">
                <div class="flex flex-wrap justify-end gap-2">
                  <UIButton
                    type="button"
                    size="sm"
                    variant="subtle"
                    intent="neutral"
                    @click="dialog.setOpen(false)"
                    >Annuler</UIButton
                  >
                  <UIButton type="button" size="sm" intent="error" @click="confirmDelete"
                    >Oui, supprimer</UIButton
                  >
                </div>
              </template>
            </UIDialog>
          </section>
        </UICardBase>

        <UICardBase
          intent="neutral"
          :ui="{ root: 'min-w-0 md:col-span-2 xl:col-span-5', body: 'p-5 sm:p-6' }"
        >
          <section aria-labelledby="share-title">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 id="share-title" class="txt-h3">Partager l’accès</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Invitez une personne ou partagez un lien à durée limitée.
                </p>
              </div>
              <UIBadge intent="primary" variant="subtle">Lien privé</UIBadge>
            </div>
            <form
              class="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
              @submit.prevent="inviteMember"
            >
              <UIFormInput
                id="share-email"
                v-model="shareEmail"
                label="E-mail de l’invité"
                aria-label="E-mail de l’invité"
                type="email"
                autocomplete="email"
                placeholder="nom@exemple.fr"
                :ui="{ root: 'min-w-0 flex-1' }"
              />
              <UIButton type="submit">Envoyer l’invitation</UIButton>
            </form>
            <p
              v-if="inviteNotice"
              class="mt-2 txt-caption"
              :class="inviteNotice.tone === 'success' ? 'text-success-text' : 'text-error-text'"
              role="status"
            >
              {{ inviteNotice.message }}
            </p>
            <UICardBase
              class="mt-5"
              intent="neutral"
              variant="subtle"
              size="sm"
              :ui="{
                body: 'flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between',
              }"
            >
              <div class="min-w-0">
                <p class="txt-caption font-medium">atelier.fr/invite/atelier-7f2a</p>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  Expire dans 7 jours · accès éditeur
                </p>
              </div>
              <UIButton
                size="sm"
                variant="subtle"
                intent="neutral"
                :aria-pressed="linkCopied"
                @click="linkCopied = !linkCopied"
                >{{ linkCopied ? 'Lien copié' : 'Copier le lien' }}</UIButton
              >
            </UICardBase>
          </section>
        </UICardBase>

        <UICardBase
          intent="neutral"
          :ui="{ root: 'min-w-0 md:col-span-2 xl:col-span-7', body: 'p-5 sm:p-6' }"
        >
          <section aria-labelledby="directory-title">
            <div class="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="directory-title" class="txt-h3">Annuaire de l’équipe</h2>
                <p class="mt-1 txt-caption text-neutral-text-subtle">
                  {{ visibleMembers.length }} sur {{ members.length }} membres · rôles modifiables
                  par les administrateurs.
                </p>
              </div>
              <UIFormInput
                id="member-search"
                v-model="directoryFilter"
                label="Rechercher un membre"
                aria-label="Rechercher un membre"
                type="search"
                placeholder="Nom ou e-mail"
                :ui="{ root: 'w-full sm:max-w-56' }"
              />
            </div>
            <ul class="mt-4 divide-y divide-neutral-border-subtle" aria-label="Membres de l’équipe">
              <li
                v-for="member in visibleMembers"
                :key="member.email"
                class="flex min-w-0 flex-wrap items-center gap-3 py-3"
              >
                <UIAvatar
                  :name="member.name"
                  letters-only
                  size="sm"
                  :aria-label="`Avatar de ${member.name}`"
                />
                <div class="min-w-0 flex-1">
                  <p class="truncate txt-label">{{ member.name }}</p>
                  <p class="truncate txt-caption text-neutral-text-subtle">{{ member.email }}</p>
                </div>
                <div class="flex shrink-0 flex-col gap-2">
                  <label
                    :id="`role-${member.initials}-label`"
                    class="txt-caption text-neutral-text-subtle"
                    :for="`select:role-${member.initials}:trigger`"
                    >Rôle de {{ member.name }}</label
                  >
                  <UIFormSelect
                    :id="`role-${member.initials}`"
                    :ids="{ label: `role-${member.initials}-label` }"
                    :model-value="[member.role]"
                    :items="roleOptions"
                    :disabled="member.role === 'Propriétaire'"
                    size="sm"
                    @update:model-value="updateRole(member.email, $event[0] ?? member.role)"
                  />
                </div>
              </li>
              <li
                v-if="visibleMembers.length === 0"
                class="py-5 txt-caption text-neutral-text-subtle"
              >
                Aucun membre ne correspond à cette recherche.
              </li>
            </ul>
          </section>
        </UICardBase>

        <UICardBase
          intent="neutral"
          variant="subtle"
          :ui="{
            root: 'min-w-0 md:col-span-2 xl:col-span-12',
            body: 'flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6',
          }"
        >
          <div>
            <h2 class="txt-label">Comprendre les rôles</h2>
            <p class="mt-1 txt-caption text-neutral-text-subtle">
              Chaque rôle définit précisément les actions possibles dans l’espace.
            </p>
          </div>
          <div class="grid grid-cols-1 gap-2 text-xs sm:grid-cols-3 sm:gap-4">
            <p>
              <UIBadge intent="accent" variant="subtle">Admin</UIBadge
              ><span class="ml-2 text-neutral-text-subtle">Gère les membres et réglages</span>
            </p>
            <p>
              <UIBadge intent="primary" variant="subtle">Éditeur</UIBadge
              ><span class="ml-2 text-neutral-text-subtle">Crée et modifie les projets</span>
            </p>
            <p>
              <UIBadge intent="neutral" variant="subtle">Lecteur</UIBadge
              ><span class="ml-2 text-neutral-text-subtle">Consulte sans modifier</span>
            </p>
          </div>
        </UICardBase>
      </div>
      <p class="sr-only" role="status" aria-live="polite">
        {{ deleted ? 'Le compte de démonstration a été supprimé.' : '' }}
      </p>
    </div>
  </main>
</template>
