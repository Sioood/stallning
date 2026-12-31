import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'

import UIChartDonut from '~ui/app/components/Chart/Donut.vue'
import UIChartLegend from '~ui/app/components/Chart/Legend.vue'
import UIChartStackedBar from '~ui/app/components/Chart/StackedBar.vue'

describe('UIChartLegend', () => {
  it('renders concrete DS fallbacks on standalone swatches and cycles past eight items', async () => {
    const series = Array.from({ length: 10 }, (_, index) => ({
      color: index === 0 ? 'var(--vis-color0)' : undefined,
      key: `series-${index}`,
      label: `Série ${index + 1}`,
    }))
    const wrapper = await mountSuspended(UIChartLegend, { props: { series } })
    const swatches = wrapper.findAll('[aria-hidden="true"]')

    expect(swatches).toHaveLength(10)
    expect(swatches[0]?.attributes('style')).toContain('var(--color-blue-icon)')
    expect(swatches[7]?.attributes('style')).toContain('var(--vis-color7')
    expect(swatches[8]?.attributes('style')).toContain('var(--vis-color0')
  })

  it('exposes a localized accessible name', async () => {
    const wrapper = await mountSuspended(UIChartLegend, {
      props: { series: [{ key: 'a', label: 'Alpha' }] },
    })

    expect(wrapper.get('[role="list"]').attributes('aria-label')).toBe('Légende du graphique')
  })
})

describe('UIChartDonut empty state', () => {
  it('renders localized guidance as a single paragraph with status role', async () => {
    const wrapper = await mountSuspended(UIChartDonut, { props: { data: [], value: undefined } })
    const status = wrapper.get('[role="status"]')

    expect(status.text()).toContain('Fournissez')
    expect(status.text()).toContain('afficher le graphique')
    expect(status.find('p').exists()).toBe(true)
    expect(status.findAll('code').map((code) => code.text())).toEqual(['data', 'value'])
  })
})

describe('UIChartStackedBar empty state', () => {
  it('renders localized guidance with inline code placeholders', async () => {
    const wrapper = await mountSuspended(UIChartStackedBar, {
      props: { data: [], series: undefined, x: undefined, y: undefined },
    })
    const status = wrapper.get('[role="status"]')

    expect(status.text()).toContain('Fournissez')
    expect(status.find('p').exists()).toBe(true)
    expect(status.findAll('code').map((code) => code.text())).toEqual(['data', 'x', 'series', 'y'])
  })
})
