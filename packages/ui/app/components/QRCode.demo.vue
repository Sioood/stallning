<script setup lang="ts">
import { useQrCode } from '@ark-ui/vue/qr-code'

const url = ref('https://stallning.dev')
const intents = ['neutral', 'primary', 'secondary', 'accent', 'blackAndWhite'] as const
const sizes = [
  { class: 'size-24', label: 'Compact' },
  { class: 'size-32', label: 'Default' },
  { class: 'size-40', label: 'Large' },
]

const externalQrCode = useQrCode({ value: 'https://ark-ui.com' })
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-8 p-4 text-neutral-text sm:p-6">
    <section class="rounded-xl border border-neutral-border bg-neutral-surface p-5">
      <div class="mb-5">
        <h3 class="text-lg font-semibold">Start with a value</h3>
        <p class="mt-1 text-sm text-neutral-text-subtle">
          The code updates as the URL changes. Scan it to open the destination.
        </p>
      </div>
      <div class="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div class="size-32 shrink-0">
          <UIQRCode v-model="url" intent="blackAndWhite" />
        </div>
        <div class="min-w-0 flex-1">
          <label for="qr-code-url" class="mb-1.5 block text-sm font-medium">Destination URL</label>
          <input
            id="qr-code-url"
            v-model="url"
            type="url"
            class="w-full rounded-md border border-neutral-border bg-neutral-surface px-3 py-2 text-sm text-neutral-text outline-none focus-visible:ring-2 focus-visible:ring-primary-border"
          />
          <p class="mt-2 font-mono text-xs break-all text-neutral-text-subtle">{{ url }}</p>
        </div>
      </div>
    </section>

    <section class="rounded-xl border border-neutral-border bg-neutral-surface p-5">
      <div class="mb-5">
        <h3 class="text-lg font-semibold">Size and intent</h3>
        <p class="mt-1 text-sm text-neutral-text-subtle">
          Choose a presentation size or a semantic color intent.
        </p>
      </div>
      <div class="grid gap-6 sm:grid-cols-2">
        <div class="flex flex-wrap items-end gap-5">
          <div v-for="size in sizes" :key="size.label" class="flex flex-col items-center gap-2">
            <div :class="size.class">
              <UIQRCode v-model="url" intent="blackAndWhite" />
            </div>
            <span class="text-xs text-neutral-text-subtle">{{ size.label }}</span>
          </div>
        </div>
        <div class="flex flex-wrap items-start gap-4">
          <div v-for="intent in intents" :key="intent" class="flex flex-col items-center gap-2">
            <div class="size-24">
              <UIQRCode v-model="url" :intent />
            </div>
            <span class="text-xs text-neutral-text-subtle capitalize">{{ intent }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="rounded-xl border border-neutral-border bg-neutral-surface p-5">
      <h3 class="mb-4 text-lg font-semibold">Overlay and download</h3>
      <div class="flex flex-wrap items-start gap-8">
        <div class="flex flex-col gap-2">
          <span class="text-sm font-medium">Overlay</span>
          <div class="size-36">
            <UIQRCode v-model="url" intent="primary" :encoding="{ ecc: 'H', boostEcc: true }">
              <template #overlay>
                <div
                  class="flex size-8 items-center justify-center rounded-full bg-primary-fill text-primary-on-fill"
                >
                  <Icon name="tabler:link" class="size-4" />
                </div>
              </template>
            </UIQRCode>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-sm font-medium">Downloadable</span>
          <div class="size-36">
            <UIQRCode
              v-model="url"
              intent="blackAndWhite"
              downloadable
              download-label="Download PNG"
              file-name="my-qr.png"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="rounded-xl border border-neutral-border bg-neutral-surface p-5">
      <h3 class="mb-4 text-lg font-semibold">Error correction</h3>
      <div class="flex flex-wrap gap-6">
        <div
          v-for="ecc in ['L', 'M', 'Q', 'H']"
          :key="ecc"
          class="flex flex-col items-center gap-2"
        >
          <div class="size-24">
            <UIQRCode
              v-model="url"
              :encoding="{ ecc: ecc as 'L' | 'M' | 'Q' | 'H', boostEcc: true }"
            />
          </div>
          <span class="text-xs text-neutral-text-subtle">ECC: {{ ecc }}</span>
        </div>
      </div>
    </section>

    <section class="rounded-xl border border-neutral-border bg-neutral-surface p-5">
      <h3 class="mb-1 text-lg font-semibold">Externally controlled value</h3>
      <p class="mb-4 text-sm text-neutral-text-subtle">
        Created via <code>useQrCode()</code>; update the code using the controls.
      </p>
      <div class="mb-4 flex flex-wrap gap-2">
        <UIButton size="sm" variant="subtle" @click="externalQrCode.setValue('https://ark-ui.com')">
          Ark UI
        </UIButton>
        <UIButton size="sm" variant="subtle" @click="externalQrCode.setValue('https://vuejs.org')">
          Vue.js
        </UIButton>
        <UIButton size="sm" variant="subtle" @click="externalQrCode.setValue('https://nuxt.com')">
          Nuxt
        </UIButton>
      </div>
      <div class="size-36">
        <UIQRCode :value="externalQrCode" intent="accent" />
      </div>
    </section>
  </div>
</template>
