<script setup lang="ts">
import { getCoreRowModel, useVueTable } from '@tanstack/vue-table'
import { computed, h, shallowRef } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UIFormSelect from '~ui/app/components/Form/Select/index.vue'
import UITable from '~ui/app/components/Table/index.vue'

import type { SelectItem } from '~ui/app/components/Form/Select/index.vue'
import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

type InvoiceStatus = 'Payée' | 'En attente'
type Invoice = { amount: string; date: string; id: string; status: InvoiceStatus; period: string }

const invoices: readonly Invoice[] = [
  {
    amount: '€ 248,00',
    date: '01 juil. 2024',
    id: 'INV-2024-006',
    period: 'Juin 2024',
    status: 'En attente',
  },
  {
    amount: '€ 231,50',
    date: '01 juin 2024',
    id: 'INV-2024-005',
    period: 'Mai 2024',
    status: 'Payée',
  },
  {
    amount: '€ 219,00',
    date: '01 mai 2024',
    id: 'INV-2024-004',
    period: 'Avril 2024',
    status: 'Payée',
  },
  {
    amount: '€ 204,00',
    date: '01 avr. 2024',
    id: 'INV-2024-003',
    period: 'Mars 2024',
    status: 'Payée',
  },
]
const invoiceFilter = shallowRef<string[]>(['Toutes'])
const invoiceFilterOptions: SelectItem[] = [
  { label: 'Toutes', value: 'Toutes' },
  { label: 'Payée', value: 'Payée' },
  { label: 'En attente', value: 'En attente' },
]
const notice = shallowRef('')
const visibleInvoices = computed<Invoice[]>(() =>
  invoiceFilter.value[0] === 'Toutes'
    ? [...invoices]
    : invoices.filter((invoice) => invoice.status === invoiceFilter.value[0]),
)
const invoiceColumns: UITableColumn<Invoice>[] = [
  { accessorKey: 'id', header: 'FACTURE' },
  { accessorKey: 'period', header: 'PÉRIODE' },
  { accessorKey: 'date', header: 'DATE' },
  { accessorKey: 'amount', header: 'MONTANT' },
  {
    accessorKey: 'status',
    cell: ({ row }) =>
      h(UIBadge, {
        intent: row.original.status === 'Payée' ? 'success' : 'warning',
        label: row.original.status,
        size: 'sm',
        variant: 'subtle',
      }),
    header: 'STATUT',
  },
  {
    cell: ({ row }) =>
      h(
        UIButton,
        {
          'aria-label': `Télécharger la facture ${row.original.id}`,
          intent: 'neutral',
          onClick: () => downloadInvoice(row.original),
          size: 'sm',
          type: 'button',
          variant: 'subtle',
        },
        { default: () => 'PDF ↓' },
      ),
    header: 'ACTION',
    id: 'action',
  },
]

const invoiceTable = useVueTable<Invoice>({
  get columns() {
    return invoiceColumns
  },
  get data() {
    return visibleInvoices.value
  },
  getCoreRowModel: getCoreRowModel(),
})

function downloadInvoice(invoice: Invoice) {
  notice.value = `La facture ${invoice.id} est prête au téléchargement.`
}

function updatePaymentMethod() {
  notice.value = 'Les informations du moyen de paiement sont prêtes à être modifiées.'
}
</script>

<template>
  <main
    class="min-h-screen bg-primary-bg txt-label text-neutral-text"
    aria-labelledby="billing-title"
  >
    <header
      class="flex h-14 items-center justify-between gap-3 border-b border-neutral-border px-4 sm:px-8"
    >
      <nav
        class="flex min-w-0 items-center gap-2 txt-caption text-neutral-text-subtle"
        aria-label="Fil d’Ariane"
      >
        <span>Workspace</span><span aria-hidden="true">/</span
        ><span class="font-semibold text-neutral-text">Facturation</span>
      </nav>
      <span class="shrink-0 txt-overline text-success-text">DONNÉES LOCALES</span>
    </header>
    <div class="mx-auto w-full max-w-[1120px] px-4 pt-6 pb-10 sm:px-8 sm:pt-9">
      <div class="mb-7 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="m-0 txt-overline text-neutral-text-subtle">GESTION DU COMPTE</p>
          <h1 id="billing-title" class="mt-2 mb-1 txt-h4">Facturation & factures</h1>
          <p class="m-0 txt-base text-neutral-text-subtle">
            Consultez votre abonnement, votre consommation et vos factures.
          </p>
        </div>
        <UIButton intent="primary" size="sm" @click="updatePaymentMethod"
          >Gérer l’abonnement</UIButton
        >
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(250px,0.9fr)]">
        <UICardBase intent="neutral" variant="default" size="sm" :ui="{ body: 'p-4 sm:p-5' }">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="m-0 txt-overline text-neutral-text-subtle">ABONNEMENT ACTUEL</p>
              <h2 class="mt-2 mb-1 txt-h5 text-neutral-text">Studio</h2>
              <p class="m-0 txt-caption text-neutral-text-subtle">
                Facturation mensuelle · Prochain renouvellement le 01 août 2024
              </p>
            </div>
            <UIBadge intent="success" variant="subtle" size="sm">Actif</UIBadge>
          </div>
          <div
            class="mt-6 flex flex-wrap items-end justify-between gap-2 border-t border-neutral-border pt-4"
          >
            <strong class="txt-numeric txt-h5 text-neutral-text"
              >€ 248<span class="txt-caption font-normal text-neutral-text-subtle">
                / mois</span
              ></strong
            ><span class="txt-caption text-neutral-text-subtle">12 membres · 3 projets</span>
          </div>
        </UICardBase>
        <UICardBase
          intent="neutral"
          variant="subtle"
          size="sm"
          :ui="{ body: 'flex flex-col p-4 sm:p-5' }"
        >
          <p class="m-0 txt-overline text-neutral-text-subtle">MOYEN DE PAIEMENT</p>
          <div class="mt-4 flex items-center gap-3">
            <span
              class="grid h-10 w-12 shrink-0 place-items-center rounded-xs border border-neutral-border bg-primary-bg txt-caption font-bold text-neutral-text"
              aria-hidden="true"
              >VISA</span
            >
            <div class="min-w-0">
              <strong class="block txt-label text-neutral-text">Visa se terminant par 4242</strong
              ><span class="txt-caption text-neutral-text-subtle"
                >Expire 08/2027 · Camille Durand</span
              >
            </div>
          </div>
          <UIButton
            class="mt-5 h-auto self-start"
            intent="neutral"
            variant="subtle"
            size="sm"
            @click="updatePaymentMethod"
            >Modifier le paiement</UIButton
          >
        </UICardBase>
      </div>

      <section class="mt-8" aria-labelledby="invoices-title">
        <div
          class="mb-4 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h2 id="invoices-title" class="m-0 txt-h6 text-neutral-text">
              Historique des factures
            </h2>
            <p class="mt-1 mb-0 txt-caption text-neutral-text-subtle">
              Téléchargez les reçus de votre espace de travail.
            </p>
          </div>
          <div class="flex w-full min-w-0 flex-col gap-2 sm:w-40">
            <label
              id="billing-status-filter-label"
              class="txt-caption text-primary-text"
              for="select:billing-status-filter:trigger"
              >Afficher</label
            >
            <UIFormSelect
              id="billing-status-filter"
              v-model="invoiceFilter"
              :ids="{ label: 'billing-status-filter-label' }"
              :items="invoiceFilterOptions"
              size="sm"
              :portalled="false"
            />
          </div>
        </div>
        <div class="overflow-hidden rounded-xs border border-neutral-border bg-neutral-surface">
          <UITable
            :value="invoiceTable"
            caption="Factures récentes"
            empty="Aucune facture pour ce filtre."
            aria-label="Factures récentes"
            role="region"
            tabindex="0"
            :ui="{ base: 'min-w-[35rem]' }"
          />
        </div>
        <p class="mt-3 mb-0 txt-caption text-neutral-text-subtle">
          Les montants incluent les taxes applicables. Devise : EUR.
        </p>
      </section>
      <UIAlert v-if="notice" class="mt-4" intent="success" :title="notice" />
    </div>
  </main>
</template>
