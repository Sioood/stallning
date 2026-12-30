import type { RowData, Table, TableState } from '@tanstack/vue-table'
import type { InjectionKey, Ref, ClassValue } from 'vue'

export type TableIntent = 'neutral' | 'primary' | 'secondary' | 'accent'
export type TableSize = 'sm' | 'md' | 'lg'
export type TableSticky = boolean | 'header' | 'footer'

export interface UITableSlotClasses {
  root?: ClassValue
  base?: ClassValue
  caption?: ClassValue
  thead?: ClassValue
  tbody?: ClassValue
  tfoot?: ClassValue
  tr?: ClassValue
  th?: ClassValue
  td?: ClassValue
  separator?: ClassValue
  empty?: ClassValue
  loading?: ClassValue
}

export interface TableChromeContext<TData = unknown> {
  intent: Ref<TableIntent>
  size: Ref<TableSize>
  sticky: Ref<TableSticky | undefined>
  loading: Ref<boolean>
  ui: Ref<Partial<UITableSlotClasses> | undefined>
  table: Ref<Table<TData>>
  emptyText: Ref<string | undefined>
}

export const tableChromeKey: InjectionKey<TableChromeContext<RowData>> = Symbol.for(
  'stallning.ui.table.chrome',
)

export type TableSlotRenderers = Record<string, (...args: unknown[]) => unknown>

export const tableSlotRenderersKey: InjectionKey<Ref<TableSlotRenderers>> = Symbol.for(
  'stallning.ui.table.slots',
)

/**
 * Registers a reactive dependency on a TanStack Vue Table instance.
 *
 * Row models are memoized plain functions outside Vue's reactivity. The Vue
 * adapter mirrors table data into its reactive state, so reading it lets a
 * computed/render effect refresh when data or table state changes.
 */
export function trackTableState<TData extends RowData>(table: Table<TData>): void {
  // Vue Table mirrors its reactive data ref into table state under `data`.
  const state = table.getState() as TableState & { data?: unknown }
  void state.data
}
