import { cdp, page, userEvent } from '@vitest/browser/context'
import { test, afterEach, expect, vi } from 'vitest'

import Button from '~ui/app/components/Button.vue'
import { cn } from '~ui/app/utils/cn'

import { mountForVisual } from './mount'
import { expectPngSnapshot } from './png-snapshot'

const specFolder = 'button.visual.test.ts'
const screenshotDir = `./__screenshots__/${specFolder}`

let cleanup: (() => void) | undefined

afterEach(() => {
  cleanup?.()
  cleanup = undefined
})

test.each([
  { height: 32, size: 'sm' },
  { height: 40, size: 'md' },
  { height: 48, size: 'lg' },
] as const)('Button $size has the intended geometry', ({ height, size }) => {
  const { el, unmount } = mountForVisual(Button, { size, text: 'Action' })
  cleanup = unmount

  const button = el.querySelector('button')!
  expect(getComputedStyle(button).borderRadius).toBe('1px')
  expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(height)
})

test('Button keeps a long label visible at mobile width', () => {
  const text = 'Review and confirm the workspace configuration'
  const { el, unmount } = mountForVisual(Button, { text })
  cleanup = unmount
  el.style.width = '320px'

  const button = el.querySelector('button')!
  expect(button.textContent).toContain(text)
  expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth)
  expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(320)
})

test.each([
  { props: { text: 'Action' }, selector: 'button' },
  { props: { text: 'Documentation', to: 'https://example.com' }, selector: 'a' },
])(
  'Button $selector has a visible keyboard focus outline in forced colors',
  async ({ props, selector }) => {
    const session = cdp()
    await session.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'forced-colors', value: 'active' }],
    })

    try {
      vi.stubGlobal('cn', cn)
      const { el, unmount } = mountForVisual(Button, props)
      cleanup = unmount
      const control = el.querySelector<HTMLElement>(selector)!
      await userEvent.keyboard('{Tab}')

      expect(document.activeElement).toBe(control)
      expect(control.matches(':focus-visible')).toBe(true)
      const style = getComputedStyle(control)
      expect(style.outlineStyle).toBe('solid')
      expect(Number.parseFloat(style.outlineWidth)).toBeGreaterThanOrEqual(2)
      expect(style.outlineColor).not.toBe(style.backgroundColor)
    } finally {
      vi.unstubAllGlobals()
      await session.send('Emulation.setEmulatedMedia', { features: [] })
    }
  },
)

test('Button default/neutral renders correctly', async () => {
  const { el, unmount } = mountForVisual(Button, {
    intent: 'neutral',
    size: 'md',
    text: 'Click me',
    variant: 'default',
  })
  cleanup = unmount

  await expectPngSnapshot({
    element: el.querySelector('button')!,
    filename: 'button-default-neutral.png',
    screenshotPathFromTestFile: `${screenshotDir}/button-default-neutral.png`,
    specFolder,
  })
})

test('Button default/primary renders correctly', async () => {
  const { el, unmount } = mountForVisual(Button, {
    intent: 'primary',
    size: 'md',
    text: 'Primary',
    variant: 'default',
  })
  cleanup = unmount

  await expectPngSnapshot({
    element: el.querySelector('button')!,
    filename: 'button-default-primary.png',
    screenshotPathFromTestFile: `${screenshotDir}/button-default-primary.png`,
    specFolder,
  })
})

test('Button default/primary (defaults) hover shows hover styles', async () => {
  const { el, unmount } = mountForVisual(Button, {
    text: 'Hover me',
  })
  cleanup = unmount

  const btn = el.querySelector('button')!
  const locator = page.elementLocator(btn)
  await locator.hover()
  try {
    await expectPngSnapshot({
      element: btn,
      filename: 'button-default-primary-hover.png',
      screenshotPathFromTestFile: `${screenshotDir}/button-default-primary-hover.png`,
      specFolder,
    })
  } finally {
    await locator.unhover()
  }
})

test('Button subtle/secondary renders correctly', async () => {
  const { el, unmount } = mountForVisual(Button, {
    intent: 'secondary',
    size: 'md',
    text: 'Secondary',
    variant: 'subtle',
  })
  cleanup = unmount

  await expectPngSnapshot({
    element: el.querySelector('button')!,
    filename: 'button-subtle-secondary.png',
    screenshotPathFromTestFile: `${screenshotDir}/button-subtle-secondary.png`,
    specFolder,
  })
})

test('Button ghost/accent renders correctly', async () => {
  const { el, unmount } = mountForVisual(Button, {
    intent: 'accent',
    size: 'md',
    text: 'Ghost',
    variant: 'ghost',
  })
  cleanup = unmount

  await expectPngSnapshot({
    element: el.querySelector('button')!,
    filename: 'button-ghost-accent.png',
    screenshotPathFromTestFile: `${screenshotDir}/button-ghost-accent.png`,
    specFolder,
  })
})

test('Button small size renders correctly', async () => {
  const { el, unmount } = mountForVisual(Button, {
    intent: 'primary',
    size: 'sm',
    text: 'Small',
    variant: 'default',
  })
  cleanup = unmount

  await expectPngSnapshot({
    element: el.querySelector('button')!,
    filename: 'button-size-sm.png',
    screenshotPathFromTestFile: `${screenshotDir}/button-size-sm.png`,
    specFolder,
  })
})

test('Button large size renders correctly', async () => {
  const { el, unmount } = mountForVisual(Button, {
    intent: 'primary',
    size: 'lg',
    text: 'Large',
    variant: 'default',
  })
  cleanup = unmount

  await expectPngSnapshot({
    element: el.querySelector('button')!,
    filename: 'button-size-lg.png',
    screenshotPathFromTestFile: `${screenshotDir}/button-size-lg.png`,
    specFolder,
  })
})

test('Button disabled state renders correctly', async () => {
  const { el, unmount } = mountForVisual(Button, {
    disabled: true,
    intent: 'primary',
    size: 'md',
    text: 'Disabled',
    variant: 'default',
  })
  cleanup = unmount

  await expectPngSnapshot({
    element: el.querySelector('button')!,
    filename: 'button-disabled.png',
    screenshotPathFromTestFile: `${screenshotDir}/button-disabled.png`,
    specFolder,
  })
})
