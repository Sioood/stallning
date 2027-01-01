import { mountSuspended } from '@nuxt/test-utils/runtime'
import { getCoreRowModel, useVueTable } from '@tanstack/vue-table'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'

import ColumnFilter from '~ui/app/components/Table/helpers/ColumnFilter.vue'
import ExpandToggle from '~ui/app/components/Table/helpers/ExpandToggle.vue'
import GlobalFilter from '~ui/app/components/Table/helpers/GlobalFilter.vue'
import RowActionsMenu from '~ui/app/components/Table/helpers/RowActionsMenu.vue'
import RowContextMenu from '~ui/app/components/Table/helpers/RowContextMenu.vue'
import RowSelectionCell from '~ui/app/components/Table/helpers/RowSelectionCell.vue'
import RowSelectionHeader from '~ui/app/components/Table/helpers/RowSelectionHeader.vue'
import SortHeader from '~ui/app/components/Table/helpers/SortHeader.vue'
import UITable from '~ui/app/components/Table/index.vue'
import { useUITable } from '~ui/app/composables/useUITable'

import {
  createActionsColumn,
  createExpandToggleColumn,
  createSelectionColumn,
} from '~/utils/Components/Table/column-helpers'

import type { UITableColumn } from '~/utils/Components/Table/types'

type Payment = {
  id: string
  email: string
  amount: number
}

const sampleData: Payment[] = [
  { amount: 100, email: 'alice@example.com', id: '1' },
  { amount: 200, email: 'bob@example.com', id: '2' },
]

describe('UITable (assembled)', () => {
  it('renders rows from data', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          const data = ref(sampleData)
          return () => h(UITable, { data: data.value, 'data-testid': 'table-root' })
        },
      }),
    )

    expect(wrapper.find('table').exists()).toBe(true)
    expect(wrapper.text()).toContain('alice@example.com')
    expect(wrapper.text()).toContain('bob@example.com')
  })

  it('omits zero rowspan on header cells', async () => {
    const wrapper = await mountSuspended(UITable, {
      props: {
        columns: [
          { accessorKey: 'email', header: 'Email' },
          { accessorKey: 'amount', header: 'Amount' },
        ],
        data: sampleData,
      },
    })

    const headers = wrapper.findAll('thead th')
    expect(headers.length).toBeGreaterThan(0)
    for (const header of headers) {
      expect(header.attributes('rowspan')).toBeUndefined()
    }
  })

  it('renders empty state when data is empty', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          return () => h(UITable, { data: [], empty: 'No payments yet' })
        },
      }),
    )

    expect(wrapper.text()).toContain('No payments yet')
  })

  it('selects selectable rows with Enter and Space', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(UITable, {
      props: {
        columns: [{ accessorKey: 'email', header: 'Email' }],
        data: sampleData,
        onSelect,
        selectable: true,
      },
    })
    const row = wrapper.find('tbody tr')

    expect(row.attributes('tabindex')).toBe('0')
    await row.trigger('keydown', { key: 'Enter' })
    await row.trigger('keydown', { key: ' ' })

    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('keeps nonselectable rows out of keyboard navigation', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(UITable, {
      props: {
        columns: [{ accessorKey: 'email', header: 'Email' }],
        data: sampleData,
        onSelect,
      },
    })
    const row = wrapper.find('tbody tr')

    expect(row.attributes('tabindex')).toBeUndefined()
    await row.trigger('keydown', { key: 'Enter' })
    await row.trigger('keydown', { key: ' ' })

    expect(onSelect).not.toHaveBeenCalled()
  })

  it('does not select a row from nested interactive targets', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(UITable, {
      props: {
        columns: [
          {
            accessorKey: 'email',
            cell: () =>
              h('div', [
                h('button', { 'data-testid': 'nested-button' }),
                h('a', { 'data-testid': 'nested-link', href: '#' }),
                h('input', { 'data-testid': 'nested-input' }),
                h('input', { 'data-testid': 'nested-checkbox', type: 'checkbox' }),
              ]),
            header: 'Email',
          },
        ],
        data: sampleData,
        onSelect,
        selectable: true,
      },
    })

    for (const target of wrapper.findAll('button, a, input')) {
      await target.trigger('keydown', { key: 'Enter' })
      await target.trigger('keydown', { key: ' ' })
    }

    expect(onSelect).not.toHaveBeenCalled()
  })

  it('supports custom cell slots', async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          const data = ref(sampleData)
          const columns = ref([
            { accessorKey: 'email', header: 'Email' },
            { accessorKey: 'amount', header: 'Amount' },
          ])

          return () =>
            h(
              UITable,
              { columns: columns.value, data: data.value },
              {
                'email-cell': ({ row }: { row: { original: Payment } }) =>
                  h('span', { 'data-testid': 'email-cell' }, row.original.email.toUpperCase()),
              },
            )
        },
      }),
    )

    expect(wrapper.find('[data-testid="email-cell"]').text()).toBe('ALICE@EXAMPLE.COM')
  })

  it('sorts rows when sorting state changes', async () => {
    const sorting = ref([{ desc: false, id: 'email' }])
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([
      { accessorKey: 'email', enableSorting: true, header: 'Email' },
    ])

    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          const table = useUITable({
            columns,
            data,
            stateModels: { sorting },
          })

          return () =>
            h('div', [
              h(
                'span',
                { 'data-testid': 'first-email' },
                table.getRowModel().rows[0]?.original.email ?? '',
              ),
              h(
                'button',
                {
                  'data-testid': 'sort-email',
                  onClick: (event: Event) => {
                    table.getColumn('email')?.getToggleSortingHandler()?.(event)
                  },
                },
                'Sort email',
              ),
            ])
        },
      }),
    )

    expect(wrapper.find('[data-testid="first-email"]').text()).toBe('alice@example.com')
    await wrapper.find('[data-testid="sort-email"]').trigger('click')
    await flushPromises()
    expect(sorting.value).toEqual([{ desc: true, id: 'email' }])
    expect(wrapper.find('[data-testid="first-email"]').text()).toBe('bob@example.com')
  })

  it('announces active sorting on the owning header cell', async () => {
    const sorting = ref<{ desc: boolean; id: string }[]>([])
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([
      {
        accessorKey: 'email',
        enableSorting: true,
        header: ({ column }) => h(SortHeader, { column, label: 'Email' }),
      },
      {
        accessorKey: 'amount',
        enableSorting: false,
        header: ({ column }) => h(SortHeader, { column, label: 'Amount' }),
      },
    ])

    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          return () =>
            h(UITable, {
              columns: columns.value,
              data: data.value,
              sorting: sorting.value,
              'onUpdate:sorting': (value) => {
                sorting.value = value
              },
            })
        },
      }),
    )

    const [sortableHeader, nonSortableHeader] = wrapper.findAll('thead th')
    const sortableButton = sortableHeader?.get('button')

    expect(sortableHeader?.attributes('aria-sort')).toBeUndefined()
    expect(nonSortableHeader?.attributes('aria-sort')).toBeUndefined()
    expect(sortableButton?.attributes('aria-sort')).toBeUndefined()

    await sortableButton?.trigger('click')
    await flushPromises()
    expect(sortableHeader?.attributes('aria-sort')).toBe('ascending')

    await sortableButton?.trigger('click')
    await flushPromises()
    expect(sortableHeader?.attributes('aria-sort')).toBe('descending')

    await sortableButton?.trigger('click')
    await flushPromises()
    expect(sorting.value).toEqual([])
    expect(sortableHeader?.attributes('aria-sort')).toBeUndefined()
  })

  it('updates row selection through the table api', async () => {
    const rowSelection = ref<Record<string, boolean>>({})
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([{ accessorKey: 'email', header: 'Email' }])

    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          const table = useUITable({
            columns,
            data,
            getRowId: (row) => row.id,
            stateModels: { rowSelection },
          })

          return () =>
            h(
              'button',
              {
                'data-testid': 'select-first',
                onClick: () => {
                  table.getRowModel().rows[0]?.toggleSelected(true)
                },
              },
              'Select first',
            )
        },
      }),
    )

    await wrapper.find('[data-testid="select-first"]').trigger('click')
    await flushPromises()
    expect(Object.values(rowSelection.value).filter(Boolean).length).toBe(1)
  })

  it('filters rows through global filter state', async () => {
    const globalFilter = ref('')
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([{ accessorKey: 'email', header: 'Email' }])

    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          const table = useUITable({
            columns,
            data,
            stateModels: { globalFilter },
          })

          return () =>
            h('div', [
              h('span', { 'data-testid': 'row-count' }, String(table.getRowModel().rows.length)),
              h(
                'button',
                {
                  'data-testid': 'filter-bob',
                  onClick: () => {
                    table.setGlobalFilter('bob')
                  },
                },
                'Filter bob',
              ),
            ])
        },
      }),
    )

    expect(wrapper.find('[data-testid="row-count"]').text()).toBe('2')
    await wrapper.find('[data-testid="filter-bob"]').trigger('click')
    await flushPromises()
    expect(globalFilter.value).toBe('bob')
    expect(wrapper.find('[data-testid="row-count"]').text()).toBe('1')
  })

  it('calls toggleSelected from the selection cell checkbox', async () => {
    const toggleSelected = vi.fn()
    const wrapper = await mountSuspended(RowSelectionCell, {
      props: {
        checked: false,
        toggleSelected,
      },
    })

    expect(wrapper.find('[data-scope="checkbox"][data-part="root"]').attributes('aria-label')).toBe(
      'Sélectionner la ligne',
    )

    await wrapper.find('input[type="checkbox"]').trigger('click')
    await flushPromises()
    expect(toggleSelected).toHaveBeenCalledWith(true)
  })

  it('localizes table helper labels and placeholders in fr-FR', async () => {
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([
      createSelectionColumn({ Cell: RowSelectionCell, Header: RowSelectionHeader }),
      createExpandToggleColumn({ Toggle: ExpandToggle }),
      {
        accessorKey: 'email',
        header: () => h(ColumnFilter, { columnId: 'email' }),
      },
      createActionsColumn({
        components: { Cell: RowActionsMenu },
        getItems: () => [{ label: 'Voir', type: 'item' as const, value: 'view' }],
      }),
    ])

    const Host = defineComponent({
      components: { GlobalFilter, UITable },
      setup() {
        return { columns, data, getRowId: (row: Payment) => row.id }
      },
      template: `
        <UITable :data :columns :get-row-id="getRowId">
          <template #toolbar>
            <GlobalFilter />
          </template>
        </UITable>
      `,
    })

    const wrapper = await mountSuspended(Host)

    const globalFilter = wrapper.find('input[aria-label="Rechercher dans le tableau"]')
    expect(globalFilter.exists()).toBe(true)
    expect(globalFilter.attributes('placeholder')).toBe('Rechercher…')

    const columnFilter = wrapper.find('input[aria-label="Filtrer la colonne email"]')
    expect(columnFilter.exists()).toBe(true)
    expect(columnFilter.attributes('placeholder')).toBe('Filtrer…')

    expect(wrapper.find('button[aria-label="Basculer les détails de la ligne"]').exists()).toBe(
      true,
    )
    expect(wrapper.find('tbody button[aria-label="Actions de la ligne"]').exists()).toBe(true)

    const headText = wrapper.find('thead').text()
    expect(headText).toContain('Développer la ligne')
    expect(headText).toContain('Actions de la ligne')

    expect(
      wrapper.find('thead [data-scope="checkbox"][data-part="root"]').attributes('aria-label'),
    ).toBe('Sélectionner toutes les lignes de cette page')
    expect(
      wrapper.find('tbody [data-scope="checkbox"][data-part="root"]').attributes('aria-label'),
    ).toBe('Sélectionner la ligne')
  })

  it('selects rows when clicking the selection checkbox', async () => {
    const rowSelection = ref<Record<string, boolean>>({})
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([
      createSelectionColumn({
        Cell: RowSelectionCell,
        Header: RowSelectionHeader,
      }),
      { accessorKey: 'email', header: 'Email' },
    ])

    const Host = defineComponent({
      components: { UITable },
      setup() {
        return { columns, data, getRowId: (row: Payment) => row.id, rowSelection }
      },
      template: `
        <UITable
          v-model:row-selection="rowSelection"
          :data
          :columns
          :get-row-id="getRowId"
        />
      `,
    })

    const wrapper = await mountSuspended(Host)

    const [, rowCheckbox] = wrapper.findAll('input[type="checkbox"]')
    expect(rowCheckbox).toBeDefined()
    await rowCheckbox!.trigger('click')
    await flushPromises()
    expect(Object.values(rowSelection.value).filter(Boolean).length).toBe(1)
  })

  it('toggles expanded rows through the expand button', async () => {
    const expanded = ref<Record<string, boolean>>({ '1': true })
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([
      createExpandToggleColumn({
        Toggle: ExpandToggle,
      }),
      { accessorKey: 'email', header: 'Email' },
    ])

    const Host = defineComponent({
      components: { UITable },
      setup() {
        return {
          columns,
          data,
          expanded,
          getRowId: (row: Payment) => row.id,
        }
      },
      template: `
        <UITable
          v-model:expanded="expanded"
          :data
          :columns
          :get-row-id="getRowId"
        >
          <template #expanded="{ row }">
            <span data-testid="expanded-content">{{ row.original.email }}</span>
          </template>
        </UITable>
      `,
    })

    const wrapper = await mountSuspended(Host)

    expect(wrapper.find('[data-testid="expanded-content"]').exists()).toBe(true)

    expect(wrapper.find('thead').text()).toContain('Développer la ligne')

    const expandButtons = wrapper.findAll('button[aria-label="Basculer les détails de la ligne"]')
    expect(expandButtons.length).toBeGreaterThan(1)

    await expandButtons[1]!.trigger('click')
    await flushPromises()

    expect(expanded.value['1']).toBe(true)
    expect(expanded.value['2']).toBe(true)
    expect(wrapper.findAll('[data-testid="expanded-content"]').length).toBe(2)
  })

  it('renders context menu items after row contextmenu', async () => {
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([{ accessorKey: 'email', header: 'Email' }])
    const getItems = vi.fn(() => [
      { label: 'Log row data', type: 'item' as const, value: 'log-row' },
      { label: 'Copy email', type: 'item' as const, value: 'copy-email' },
    ])

    const Host = defineComponent({
      components: { RowContextMenu, UITable },
      setup() {
        return { columns, data, getItems, getRowId: (row: Payment) => row.id }
      },
      template: `
        <RowContextMenu :get-items="getItems">
          <template #default="{ onContextmenu }">
            <UITable
              :data
              :columns
              :get-row-id="getRowId"
              :on-contextmenu="onContextmenu"
            />
          </template>
        </RowContextMenu>
      `,
    })

    const wrapper = await mountSuspended(Host)

    await wrapper.find('tbody tr').trigger('contextmenu', {
      clientX: 120,
      clientY: 80,
    })
    await flushPromises()

    expect(getItems).toHaveBeenCalledTimes(1)
    const menuContent = [
      ...document.querySelectorAll('[data-scope="menu"][data-part="content"]'),
    ].find((el) => el.textContent?.includes('Log row data'))
    expect(menuContent?.getAttribute('aria-label')).toBe('Menu contextuel de la ligne')
    expect(document.body.textContent).toContain('Log row data')
    expect(document.body.textContent).toContain('Copy email')
    expect(document.querySelectorAll('[data-part="item"]').length).toBeGreaterThanOrEqual(2)
  })

  it('updates rows and empty state when internal data changes reactively', async () => {
    const data = ref<Payment[]>(sampleData)
    const columns: UITableColumn<Payment>[] = [{ accessorKey: 'email', header: 'Email' }]

    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          return () => h(UITable, { columns, data: data.value, empty: 'No payments yet' })
        },
      }),
    )

    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect(wrapper.text()).not.toContain('No payments yet')

    data.value = []
    await flushPromises()

    expect(wrapper.findAll('tbody tr')).toHaveLength(0)
    expect(wrapper.text()).toContain('No payments yet')

    data.value = sampleData
    await flushPromises()

    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect(wrapper.text()).not.toContain('No payments yet')
  })

  it('updates rows and empty slot when an external reactive table changes', async () => {
    const data = ref<Payment[]>(sampleData)
    const table = useVueTable<Payment>({
      columns: [{ accessorKey: 'email', header: 'Email' }],
      data,
      getCoreRowModel: getCoreRowModel(),
    })
    const restore = () => {
      data.value = sampleData
    }

    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          return () =>
            h(
              UITable,
              { value: table },
              {
                empty: () =>
                  h('div', [
                    h('span', 'No payments yet'),
                    h(
                      'button',
                      { 'data-testid': 'restore-data', onClick: restore },
                      'Restore data',
                    ),
                  ]),
              },
            )
        },
      }),
    )

    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect(wrapper.text()).not.toContain('No payments yet')

    data.value = []
    await flushPromises()

    expect(wrapper.findAll('tbody tr')).toHaveLength(0)
    expect(wrapper.find('[data-testid="restore-data"]').exists()).toBe(true)

    await wrapper.find('[data-testid="restore-data"]').trigger('click')
    await flushPromises()

    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect(wrapper.text()).not.toContain('No payments yet')
  })

  it('keeps stable table options handlers across repeated sorts', async () => {
    const sorting = ref([{ desc: false, id: 'email' }])
    const data = ref(sampleData)
    const columns = ref<UITableColumn<Payment>[]>([
      { accessorKey: 'email', enableSorting: true, header: 'Email' },
    ])

    let table: ReturnType<typeof useUITable<Payment>> | undefined

    await mountSuspended(
      defineComponent({
        setup() {
          table = useUITable({
            columns,
            data,
            stateModels: { sorting },
          })
          return () => h('div')
        },
      }),
    )

    expect(table).toBeDefined()

    const { onSortingChange } = table!.options
    expect(onSortingChange).toBeTypeOf('function')

    for (let index = 0; index < 20; index += 1) {
      table!.getColumn('email')?.toggleSorting(index % 2 === 0)
      await flushPromises()
      expect(table!.options.onSortingChange).toBe(onSortingChange)
    }

    expect(sorting.value).toEqual([{ desc: false, id: 'email' }])
  })
})
