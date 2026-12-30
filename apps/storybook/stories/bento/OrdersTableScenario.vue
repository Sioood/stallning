<script setup lang="ts">
import { h, ref } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UITable from '~ui/app/components/Table/index.vue'
import type { UITableColumn } from '~ui/app/utils/Components/Table/types'

type Order = {
  id: string
  customer: string
  status: 'paid' | 'pending' | 'failed'
  amount: string
}

const statusIntent = {
  failed: 'error',
  paid: 'success',
  pending: 'warning',
} as const

const statusLabel = {
  failed: 'Échoué',
  paid: 'Payé',
  pending: 'En attente',
} as const

const data = ref<Order[]>([
  { amount: '148,00 €', customer: 'Marie Dupont', id: 'CMD-1042', status: 'paid' },
  { amount: '62,50 €', customer: 'Jean Martin', id: 'CMD-1041', status: 'pending' },
  { amount: '210,00 €', customer: 'Léa Bernard', id: 'CMD-1040', status: 'paid' },
  { amount: '39,90 €', customer: 'Omar Said', id: 'CMD-1039', status: 'failed' },
])

const columns = ref<UITableColumn<Order>[]>([
  { accessorKey: 'id', header: 'Réf.' },
  { accessorKey: 'customer', header: 'Client' },
  {
    accessorKey: 'status',
    cell: ({ row }) =>
      h(UIBadge, {
        intent: statusIntent[row.original.status],
        label: statusLabel[row.original.status],
        size: 'sm',
        variant: 'subtle',
      }),
    header: 'Statut',
  },
  { accessorKey: 'amount', header: 'Montant' },
])
</script>

<template>
  <UITable
    :data="data"
    :columns="columns"
    caption="Dernières commandes — filtre rapide"
    sticky="header"
    class="max-h-52"
    role="region"
    aria-label="Dernières commandes — filtre rapide"
    tabindex="0"
  />
</template>
