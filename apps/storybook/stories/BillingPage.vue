<script setup lang="ts">
import { computed, h, shallowRef } from 'vue'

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
const visibleInvoices = computed(() =>
  invoiceFilter.value[0] === 'Toutes'
    ? invoices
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
      h(
        'span',
        {
          class:
            row.original.status === 'Payée'
              ? 'text-[var(--color-success-text)]'
              : 'text-[var(--color-warning-text)]',
        },
        row.original.status,
      ),
    header: 'STATUT',
  },
  {
    cell: ({ row }) =>
      h(
        'button',
        {
          'aria-label': `Télécharger la facture ${row.original.id}`,
          class:
            'min-h-8 border border-[var(--line)] px-2 text-[var(--ink)] hover:bg-[var(--wash)] focus-visible:outline-2 focus-visible:outline-[var(--color-success-border)]',
          onClick: () => downloadInvoice(row.original),
          type: 'button',
        },
        'PDF ↓',
      ),
    header: 'ACTION',
    id: 'action',
  },
]

function downloadInvoice(invoice: Invoice) {
  notice.value = `La facture ${invoice.id} est prête au téléchargement.`
}

function updatePaymentMethod() {
  notice.value = 'Les informations du moyen de paiement sont prêtes à être modifiées.'
}
</script>

<template>
  <main
    class="billing min-h-screen bg-[var(--color-primary-bg)] font-[Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe_UI,sans-serif] text-sm leading-[1.45] text-[var(--color-neutral-text)] [--ink:var(--color-neutral-text)] [--muted:var(--color-neutral-text-muted)] [--line:var(--color-neutral-border)] [--paper:var(--color-primary-bg)] [--wash:var(--color-primary-bg-subtle)]"
    aria-labelledby="billing-title"
  >
    <header
      class="flex h-14 items-center justify-between border-b border-[var(--line)] px-8 max-[600px]:px-4"
    >
      <nav class="flex items-center gap-2 text-xs text-[var(--muted)]" aria-label="Fil d’Ariane">
        <span>Workspace</span><span aria-hidden="true">/</span
        ><span class="font-semibold text-[var(--ink)]">Facturation</span>
      </nav>
      <span class="text-[10px] tracking-[0.08em] text-[var(--color-success-text)]"
        >DONNÉES LOCALES</span
      >
    </header>
    <div class="mx-auto w-[min(100%,1120px)] px-8 pt-9 pb-10 max-[700px]:px-4 max-[700px]:pt-6">
      <div
        class="mb-7 flex items-end justify-between gap-4 max-[600px]:items-start max-[600px]:flex-col"
      >
        <div>
          <p class="m-0 text-[10px] font-bold tracking-[0.13em] text-[var(--muted)]">
            GESTION DU COMPTE
          </p>
          <h1
            id="billing-title"
            class="mt-2 mb-1 text-[clamp(26px,4vw,34px)] font-semibold tracking-[-0.045em]"
          >
            Facturation & factures
          </h1>
          <p class="m-0 text-sm text-[var(--muted)]">
            Consultez votre abonnement, votre consommation et vos factures.
          </p>
        </div>
        <UIButton intent="primary" variant="solid" size="sm" @click="updatePaymentMethod"
          >Gérer l’abonnement</UIButton
        >
      </div>

      <div
        class="grid grid-cols-[minmax(0,1.4fr)_minmax(250px,0.9fr)] gap-4 max-[700px]:grid-cols-1"
      >
        <UICardBase
          intent="neutral"
          variant="default"
          size="sm"
          :ui="{
            root: 'rounded-none border border-[var(--line)] bg-[var(--paper)]',
            body: 'p-5 max-[400px]:p-4',
          }"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="m-0 text-xs text-[var(--muted)]">ABONNEMENT ACTUEL</p>
              <h2 class="mt-2 mb-1 text-xl font-semibold">Studio</h2>
              <p class="m-0 text-xs text-[var(--muted)]">
                Facturation mensuelle · Prochain renouvellement le 01 août 2024
              </p>
            </div>
            <span
              class="border border-[var(--color-success-border)] bg-[var(--color-success-bg-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--color-success-text)]"
              >Actif</span
            >
          </div>
          <div class="mt-6 flex items-end justify-between border-t border-[var(--line)] pt-4">
            <strong class="font-[ui-monospace,monospace] text-2xl"
              >€ 248<span class="text-sm font-normal text-[var(--muted)]"> / mois</span></strong
            ><span class="text-xs text-[var(--muted)]">12 membres · 3 projets</span>
          </div>
        </UICardBase>
        <UICardBase
          intent="neutral"
          variant="default"
          size="sm"
          :ui="{
            root: 'rounded-none border border-[var(--line)] bg-[var(--wash)]',
            body: 'p-5 max-[400px]:p-4',
          }"
        >
          <p class="m-0 text-xs text-[var(--muted)]">MOYEN DE PAIEMENT</p>
          <div class="mt-4 flex items-center gap-3">
            <span
              class="grid h-10 w-12 place-items-center border border-[var(--line)] bg-[var(--paper)] text-xs font-bold"
              >VISA</span
            >
            <div>
              <strong class="block text-sm">Visa se terminant par 4242</strong
              ><span class="text-xs text-[var(--muted)]">Expire 08/2027 · Camille Durand</span>
            </div>
          </div>
          <UIButton
            class="mt-5"
            intent="neutral"
            variant="outline"
            size="sm"
            @click="updatePaymentMethod"
            >Modifier le paiement</UIButton
          >
        </UICardBase>
      </div>

      <section class="mt-8" aria-labelledby="invoices-title">
        <div
          class="mb-4 flex items-end justify-between gap-3 max-[500px]:items-start max-[500px]:flex-col"
        >
          <div>
            <h2 id="invoices-title" class="m-0 text-lg font-semibold">Historique des factures</h2>
            <p class="mt-1 mb-0 text-xs text-[var(--muted)]">
              Téléchargez les reçus de votre espace de travail.
            </p>
          </div>
          <UIFormSelect
            v-model="invoiceFilter"
            :items="invoiceFilterOptions"
            label="Afficher"
            size="sm"
            class="min-w-32"
            :portalled="false"
          />
        </div>
        <div class="overflow-x-auto border border-[var(--line)] bg-[var(--paper)]">
          <UITable
            :key="invoiceFilter[0]"
            :data="visibleInvoices"
            :columns="invoiceColumns"
            caption="Factures récentes"
            empty="Aucune facture pour ce filtre."
            class="min-w-[560px] text-xs"
          />
        </div>
        <p class="mt-3 mb-0 text-[11px] text-[var(--muted)]">
          Les montants incluent les taxes applicables. Devise : EUR.
        </p>
      </section>
      <p v-if="notice" class="mt-4 mb-0 text-xs text-[var(--color-success-text)]" role="status">
        {{ notice }}
      </p>
    </div>
  </main>
</template>
