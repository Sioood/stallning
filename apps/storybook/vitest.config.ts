import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

const dirname_ = dirname(fileURLToPath(import.meta.url))

// Keep the Vitest prebundle out of the dev server cacheDir (see .storybook/main.ts).
process.env.STORYBOOK_VITEST = 'true'

export default defineConfig({
  plugins: [
    storybookTest({
      configDir: resolve(dirname_, '.storybook'),
    }),
  ],
  test: {
    browser: {
      enabled: true,
      headless: true,
      instances: [{ browser: 'chromium' }],
      provider: playwright(),
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      reportsDirectory: './coverage',
    },
    name: 'storybook',
    root: dirname_,
    setupFiles: [resolve(dirname_, '.storybook/vitest.setup.ts')],
  },
})
