<script setup lang="ts">
import { computed, shallowRef } from 'vue'

import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'

type PageState = 'ready' | 'loading' | 'empty' | 'error'

const props = withDefaults(defineProps<{ state?: PageState }>(), { state: 'ready' })
const copied = shallowRef(false)
const copyFailed = shallowRef(false)
const statusIntent = { delivered: 'success', transit: 'info' } as const
const isReady = computed(() => props.state === 'ready')
const items = [
  { detail: 'Canvas · Natural', mark: 'T', name: 'Everyday Tote', price: '$48.00', quantity: 1 },
  {
    detail: 'Set of 2 · Chalk',
    mark: 'C',
    name: 'Stoneware Cup Set',
    price: '$64.00',
    quantity: 2,
  },
]
const events = [
  { current: true, date: 'Today, 10:42 AM', note: 'Left at front door', title: 'Delivered' },
  {
    current: false,
    date: 'Yesterday, 6:18 PM',
    note: 'Your parcel is on its way',
    title: 'Out for delivery',
  },
  {
    current: false,
    date: 'Jun 17, 8:05 AM',
    note: 'Departed regional facility',
    title: 'In transit',
  },
  {
    current: false,
    date: 'Jun 16, 2:31 PM',
    note: 'We’re preparing your order',
    title: 'Order confirmed',
  },
]

async function copyOrderNumber() {
  copied.value = false
  copyFailed.value = false

  try {
    await navigator.clipboard.writeText('AU-10482')
    copied.value = true
  } catch {
    copyFailed.value = true
  }
}
</script>

<template>
  <main
    class="order-page min-h-screen bg-[var(--color-primary-bg)] text-[var(--color-neutral-text)] [--line:var(--color-neutral-border)] [--muted:var(--color-neutral-text-muted)] [--wash:var(--color-primary-bg-subtle)]"
  >
    <header
      class="flex h-16 items-center justify-between border-b border-[var(--line)] px-8 max-[600px]:px-4"
    >
      <a
        class="flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--color-neutral-text)] no-underline"
        href="#orders"
        ><span
          class="grid size-8 place-items-center rounded-full bg-[var(--color-neutral-fill-subtle)] text-xs"
          >A</span
        >
        AUREL STUDIO</a
      >
      <nav
        class="flex gap-6 text-sm text-[var(--muted)] max-[600px]:gap-3 max-[600px]:text-xs"
        aria-label="Main navigation"
      >
        <a class="text-inherit no-underline" href="#shop">Shop</a
        ><a class="text-inherit no-underline" href="#orders">My account</a
        ><span aria-label="Shopping bag, 2 items">Bag (2)</span>
      </nav>
    </header>

    <div class="mx-auto max-w-[1080px] px-8 pt-10 pb-16 max-[600px]:px-4 max-[600px]:pt-6">
      <nav class="mb-7 text-xs text-[var(--muted)]" aria-label="Breadcrumb">
        <a class="text-inherit no-underline" href="#account">My account</a
        ><span class="px-2" aria-hidden="true">/</span
        ><span class="text-[var(--color-neutral-text)]">Order details</span>
      </nav>
      <template v-if="isReady">
        <section
          class="mb-8 flex items-end justify-between gap-5 max-[600px]:items-start max-[600px]:flex-col"
          aria-labelledby="order-title"
        >
          <div>
            <p class="mb-2 text-xs font-semibold tracking-[.14em] text-[var(--muted)] uppercase">
              Order placed June 16, 2024
            </p>
            <h1
              id="order-title"
              class="m-0 text-3xl font-semibold tracking-tight max-[600px]:text-2xl"
            >
              Order #AU-10482
            </h1>
            <p class="mt-2 mb-0 text-sm text-[var(--muted)]">
              A little something for your everyday.
            </p>
          </div>
          <UIButton
            type="button"
            intent="neutral"
            variant="outline"
            size="sm"
            @click="copyOrderNumber"
            >{{
              copied
                ? 'Order number copied'
                : copyFailed
                  ? 'Could not copy order number'
                  : 'Copy order number'
            }}</UIButton
          >
        </section>

        <div
          class="grid grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)] items-start gap-6 max-[760px]:grid-cols-1"
        >
          <div class="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
            <UICardBase
              variant="default"
              class="min-w-0 overflow-hidden border border-[var(--line)] bg-[var(--color-primary-bg)] shadow-none max-[420px]:px-2"
              :ui="{ root: 'rounded-none min-w-0 max-w-full self-stretch' }"
            >
              <div
                class="flex items-center justify-between border-b border-[var(--line)] px-5 py-4 max-[420px]:flex-col max-[420px]:items-start max-[420px]:gap-3 max-[420px]:px-4"
              >
                <div class="min-w-0">
                  <h2 class="m-0 text-base font-semibold">Shipment status</h2>
                  <p class="mt-1 mb-0 text-xs text-[var(--muted)]">
                    Tracking number
                    <span class="font-mono text-[var(--color-neutral-text)]"
                      >1Z 84X 92W 03 4412 08</span
                    >
                  </p>
                </div>
                <UIBadge :intent="statusIntent.delivered" variant="subtle" size="sm"
                  >Delivered</UIBadge
                >
              </div>
              <div class="px-5 py-5 max-[420px]:px-4">
                <div class="mb-6 flex items-center gap-3">
                  <span
                    class="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-success-bg-subtle)] text-[var(--color-success-text)]"
                    aria-hidden="true"
                    >✓</span
                  >
                  <div>
                    <p class="m-0 text-sm font-semibold">Delivered today</p>
                    <p class="mt-1 mb-0 text-xs text-[var(--muted)]">
                      Your order arrived at 10:42 AM
                    </p>
                  </div>
                </div>
                <ol class="m-0 border-l border-[var(--line)] pl-5" aria-label="Shipment updates">
                  <li
                    v-for="(event, index) in events"
                    :key="event.title"
                    class="relative pb-5 last:pb-0"
                  >
                    <span
                      class="absolute -left-[25px] top-1 size-2 rounded-full border border-[var(--line)] bg-[var(--color-primary-bg)]"
                      :class="{
                        '!border-[var(--color-success-border)] !bg-[var(--color-success-fill)]':
                          event.current || index === 1,
                      }"
                      aria-hidden="true"
                    ></span>
                    <div class="flex justify-between gap-3 max-[420px]:flex-col max-[420px]:gap-1">
                      <div>
                        <p class="m-0 text-sm font-medium">{{ event.title }}</p>
                        <p class="mt-1 mb-0 text-xs text-[var(--muted)]">{{ event.note }}</p>
                      </div>
                      <time class="shrink-0 text-xs text-[var(--muted)]">{{ event.date }}</time>
                    </div>
                  </li>
                </ol>
              </div>
            </UICardBase>

            <UICardBase
              variant="default"
              class="border border-[var(--line)] bg-[var(--color-primary-bg)] shadow-none"
              :ui="{ root: 'rounded-none' }"
            >
              <div
                class="flex items-center justify-between border-b border-[var(--line)] px-5 py-4 max-[420px]:px-4"
              >
                <h2 class="m-0 text-base font-semibold">Items in this order</h2>
                <span class="text-xs text-[var(--muted)]">3 items</span>
              </div>
              <ul class="m-0 list-none divide-y divide-[var(--line)] px-5 max-[420px]:px-4">
                <li v-for="item in items" :key="item.name" class="flex items-center gap-4 py-4">
                  <div
                    class="grid size-[58px] shrink-0 place-items-center bg-[var(--wash)] text-xl text-[var(--color-neutral-text-muted)]"
                    aria-hidden="true"
                  >
                    {{ item.mark }}
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="m-0 truncate text-sm font-medium">{{ item.name }}</p>
                    <p class="mt-1 mb-0 text-xs text-[var(--muted)]">
                      {{ item.detail }} · Qty {{ item.quantity }}
                    </p>
                  </div>
                  <span class="text-sm font-medium tabular-nums">{{ item.price }}</span>
                </li>
              </ul>
            </UICardBase>
          </div>
          <aside class="grid gap-6" aria-label="Order information">
            <UICardBase variant="default" intent="neutral" size="none" class="p-5">
              <h2 class="m-0 text-base font-semibold">Order summary</h2>
              <dl class="mt-5 grid gap-3 text-sm">
                <div class="flex justify-between gap-3">
                  <dt class="text-[var(--muted)]">Subtotal</dt>
                  <dd class="m-0 tabular-nums">$112.00</dd>
                </div>
                <div class="flex justify-between gap-3">
                  <dt class="text-[var(--muted)]">Shipping</dt>
                  <dd class="m-0">Free</dd>
                </div>
                <div class="flex justify-between gap-3">
                  <dt class="text-[var(--muted)]">Tax</dt>
                  <dd class="m-0 tabular-nums">$9.24</dd>
                </div>
                <div
                  class="mt-1 flex justify-between gap-3 border-t border-[var(--line)] pt-4 font-semibold"
                >
                  <dt>Total paid</dt>
                  <dd class="m-0 tabular-nums">$121.24</dd>
                </div>
              </dl>
              <p class="mt-5 mb-0 text-xs text-[var(--muted)]">
                Paid with Visa ending in
                <span class="font-medium text-[var(--color-neutral-text)]">4242</span>
              </p>
            </UICardBase>
            <UICardBase variant="default" intent="neutral" size="none" class="p-5">
              <h2 class="m-0 text-base font-semibold">Shipping to</h2>
              <address class="mt-4 text-sm leading-6 text-[var(--muted)] not-italic">
                Morgan Lee<br />1248 Garden Street, Apt 3<br />Brooklyn, NY 11222<br />United States
              </address>
              <a
                class="mt-4 inline-block text-sm underline underline-offset-4"
                href="mailto:help@aurel.example"
                >Need help with this order?</a
              >
            </UICardBase>
            <div class="grid gap-3">
              <UIButton type="button" intent="neutral" variant="solid" size="md"
                >Shop new arrivals</UIButton
              >
              <p class="m-0 text-center text-xs text-[var(--muted)]">
                Returns accepted through July 16, 2024.
              </p>
            </div>
          </aside>
        </div>
      </template>
      <section
        v-else
        class="grid min-h-[440px] place-content-center justify-items-center border border-[var(--line)] px-6 text-center"
        aria-live="polite"
      >
        <template v-if="props.state === 'loading'"
          ><span
            class="mb-4 size-8 animate-pulse rounded-full bg-[var(--color-neutral-fill-subtle)]"
            aria-hidden="true"
          ></span>
          <h1 class="m-0 text-xl font-semibold">Loading your order</h1>
          <p class="mt-2 text-sm text-[var(--muted)]">
            Just a moment while we gather the details.
          </p></template
        ><template v-else-if="props.state === 'empty'"
          ><span class="mb-4 text-3xl text-[var(--muted)]" aria-hidden="true">—</span>
          <h1 class="m-0 text-xl font-semibold">Order not found</h1>
          <p class="mt-2 text-sm text-[var(--muted)]">
            This order may have been removed or the link has expired.
          </p></template
        ><template v-else
          ><span class="mb-4 text-3xl text-[var(--color-error-text)]" aria-hidden="true">!</span>
          <h1 class="m-0 text-xl font-semibold">We couldn’t load this order</h1>
          <p class="mt-2 text-sm text-[var(--muted)]">Please try again in a little while.</p>
          <UIButton class="mt-3" type="button" intent="neutral" variant="outline" size="sm"
            >Try again</UIButton
          ></template
        >
      </section>
      <footer class="mt-10 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted)]">
        Aurel Studio <span class="px-1" aria-hidden="true">·</span> Thoughtfully made, for a long
        time.
      </footer>
    </div>
  </main>
</template>

<style scoped>
.order-page {
  box-sizing: border-box;
  min-height: 100vh;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
}
.order-page a:focus-visible {
  outline: 2px solid var(--color-success-border);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .order-page *,
  .order-page *::before,
  .order-page *::after {
    animation: none !important;
    scroll-behavior: auto !important;
    transition: none !important;
  }
}
</style>
