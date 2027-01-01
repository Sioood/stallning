import { defineComponent, h } from 'vue'
import { useI18n } from 'vue-i18n'

import type { MenuListEntry } from '@/components/Menu/index.vue'
import type { ColumnDef, Row } from '@tanstack/vue-table'
import type { Component, VNode } from 'vue'

type RenderableComponent = Component | string

const LocalizedSrOnlyHeader = defineComponent({
  name: 'TableLocalizedSrOnlyHeader',
  props: {
    fallback: { required: true, type: String },
    i18nKey: { required: true, type: String },
  },
  setup(headerProps) {
    const { t, te } = useI18n()
    return () =>
      h(
        'span',
        { class: 'sr-only' },
        te(headerProps.i18nKey) ? t(headerProps.i18nKey) : headerProps.fallback,
      )
  },
})

function srOnlyHeader(i18nKey: string, fallback: string): () => VNode {
  return () => h(LocalizedSrOnlyHeader, { fallback, i18nKey })
}

export interface SelectionColumnComponents {
  Header: RenderableComponent
  Cell: RenderableComponent
}

export function createSelectionColumn<TData>(
  components: SelectionColumnComponents,
): ColumnDef<TData, unknown> {
  return {
    cell: ({ row }) =>
      h(components.Cell, {
        checked: row.getIsSelected() ? true : row.getIsSomeSelected() ? 'indeterminate' : false,
        toggleSelected: (value: boolean | 'indeterminate') => {
          row.toggleSelected(!!value)
        },
      }),
    enableHiding: false,
    enableSorting: false,
    header: ({ table }) =>
      h(components.Header, {
        checked: table.getIsAllPageRowsSelected()
          ? true
          : table.getIsSomePageRowsSelected()
            ? 'indeterminate'
            : false,
        toggleSelected: (value: boolean | 'indeterminate') => {
          table.toggleAllPageRowsSelected(!!value)
        },
      }),
    id: 'select',
  }
}

export interface ExpandColumnComponents {
  Toggle: RenderableComponent
}

export function createExpandToggleColumn<TData>(
  components: ExpandColumnComponents,
): ColumnDef<TData, unknown> {
  return {
    cell: ({ row }) =>
      h(components.Toggle, {
        key: row.id,
        rowId: row.id,
      }),
    enableHiding: false,
    enableSorting: false,
    header: srOnlyHeader('table.expandRow', 'Expand row'),
    id: 'expand',
    meta: {
      class: {
        td: 'w-0',
        th: 'w-0',
      },
    },
  }
}

interface ActionsColumnComponents {
  Cell: RenderableComponent
}

export interface ActionsColumnOptions<TData> {
  components: ActionsColumnComponents
  getItems: (row: Row<TData>) => MenuListEntry[]
}

export function createActionsColumn<TData>(
  options: ActionsColumnOptions<TData>,
  id = 'actions',
): ColumnDef<TData, unknown> {
  return {
    cell: ({ row }) =>
      h(options.components.Cell, {
        items: options.getItems(row),
      }),
    enableHiding: false,
    enableSorting: false,
    header: srOnlyHeader('table.rowActions', 'Row actions'),
    id,
    meta: {
      class: {
        td: 'w-0 text-right',
        th: 'w-0 text-right',
      },
    },
  }
}
