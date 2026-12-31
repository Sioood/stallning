<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'

import UIAlert from '~ui/app/components/Alert.vue'
import UIBadge from '~ui/app/components/Badge.vue'
import UIButton from '~ui/app/components/Button.vue'
import UICardBase from '~ui/app/components/Card/Base.vue'
import UILink from '~ui/app/components/Link.vue'

type PageState = 'ready' | 'loading' | 'empty' | 'error'

const props = withDefaults(defineProps<{ state?: PageState }>(), { state: 'ready' })
const emit = defineEmits<{ retry: [] }>()
const pageState = shallowRef<PageState>(props.state)
const copied = shallowRef(false)
const copyFailed = shallowRef(false)
const isReady = computed(() => pageState.value === 'ready')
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

watch(
  () => props.state,
  (state) => {
    pageState.value = state
  },
)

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

function retry() {
  emit('retry')
  pageState.value = 'ready'
}
</script>

<template>
  <main class="min-h-screen bg-neutral-bg text-neutral-text">
    <header
      class="flex h-16 items-center justify-between gap-4 border-b border-neutral-border-subtle px-4 sm:px-8"
    >
      <UILink
        to="#orders"
        intent="neutral"
        variant="ghost"
        :ui="{
          root: 'flex w-fit items-center gap-2 txt-label font-semibold text-neutral-text no-underline hover:no-underline',
        }"
      >
        <span
          class="grid size-8 place-items-center rounded-full bg-neutral-fill-subtle txt-caption text-neutral-text"
          aria-hidden="true"
          >A</span
        >
        AUREL STUDIO
      </UILink>
      <nav
        class="flex gap-3 txt-caption text-neutral-text-subtle sm:gap-6 sm:text-label sm:leading-label"
        aria-label="Main navigation"
      >
        <UILink
          to="#shop"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Shop</UILink
        >
        <UILink
          to="#orders"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
          }"
          >My account</UILink
        >
        <UILink
          to="#bag"
          intent="neutral"
          variant="ghost"
          :ui="{
            root: 'text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
          }"
          >Bag (2)</UILink
        >
      </nav>
    </header>

    <div class="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-8 sm:pt-10">
      <nav class="mb-7" aria-label="Breadcrumb">
        <ol class="flex flex-wrap items-center gap-2 txt-caption text-neutral-text-subtle">
          <li>
            <UILink
              to="#account"
              intent="neutral"
              variant="ghost"
              :ui="{
                root: 'text-neutral-text-subtle no-underline hover:text-neutral-text hover:no-underline',
              }"
              >My account</UILink
            >
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" class="text-neutral-text">Order details</li>
        </ol>
      </nav>
      <template v-if="isReady">
        <section
          class="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5"
          aria-labelledby="order-title"
        >
          <div class="min-w-0">
            <p class="txt-overline mb-2 text-neutral-text-subtle">Order placed June 16, 2024</p>
            <h1 id="order-title" class="txt-h3 text-neutral-text">Order #AU-10482</h1>
            <p class="mt-2 txt-label text-neutral-text-subtle">
              A little something for your everyday.
            </p>
          </div>
          <UIButton
            type="button"
            intent="neutral"
            variant="subtle"
            size="sm"
            class="shrink-0"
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
          class="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]"
        >
          <div class="grid min-w-0 grid-cols-1 gap-6">
            <UICardBase
              variant="default"
              intent="neutral"
              size="md"
              :ui="{ root: 'min-w-0 overflow-hidden', body: 'p-0' }"
            >
              <div
                class="flex flex-col gap-3 border-b border-neutral-border-subtle px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div class="min-w-0">
                  <h2 class="txt-h6 text-neutral-text">Shipment status</h2>
                  <p class="mt-1 txt-caption text-neutral-text-subtle">
                    Tracking number
                    <span class="txt-mono-caption text-neutral-text">1Z 84X 92W 03 4412 08</span>
                  </p>
                </div>
                <UIBadge intent="success" variant="subtle" size="sm" label="Delivered" />
              </div>
              <div class="px-4 py-5 sm:px-5">
                <div class="mb-6 flex items-center gap-3">
                  <span
                    class="grid size-10 shrink-0 place-items-center rounded-full bg-success-surface-subtle txt-label text-success-text"
                    aria-hidden="true"
                    >✓</span
                  >
                  <div>
                    <p class="txt-label font-semibold text-neutral-text">Delivered today</p>
                    <p class="mt-1 txt-caption text-neutral-text-subtle">
                      Your order arrived at 10:42 AM
                    </p>
                  </div>
                </div>
                <ol
                  class="m-0 border-l border-neutral-border-subtle pl-5"
                  aria-label="Shipment updates"
                >
                  <li
                    v-for="(event, index) in events"
                    :key="event.title"
                    class="relative pb-5 last:pb-0"
                  >
                    <span
                      class="absolute top-1.5 -left-[25px] size-2 rounded-full border border-neutral-border bg-neutral-bg"
                      :class="
                        event.current || index === 1 ? 'border-success-border bg-success-fill' : ''
                      "
                      aria-hidden="true"
                    ></span>
                    <div class="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
                      <div>
                        <p class="txt-label font-medium text-neutral-text">{{ event.title }}</p>
                        <p class="mt-1 txt-caption text-neutral-text-subtle">{{ event.note }}</p>
                      </div>
                      <time class="shrink-0 txt-caption text-neutral-text-subtle">{{
                        event.date
                      }}</time>
                    </div>
                  </li>
                </ol>
              </div>
            </UICardBase>

            <UICardBase
              variant="default"
              intent="neutral"
              size="md"
              :ui="{ root: 'min-w-0 overflow-hidden', body: 'p-0' }"
            >
              <div
                class="flex items-center justify-between border-b border-neutral-border-subtle px-4 py-4 sm:px-5"
              >
                <h2 class="txt-h6 text-neutral-text">Items in this order</h2>
                <span class="txt-caption text-neutral-text-subtle">3 items</span>
              </div>
              <ul class="m-0 list-none divide-y divide-neutral-border-subtle px-4 sm:px-5">
                <li v-for="item in items" :key="item.name" class="flex items-center gap-4 py-4">
                  <div
                    class="grid size-14 shrink-0 place-items-center bg-neutral-surface-subtle txt-h5 text-neutral-text-subtle"
                    aria-hidden="true"
                  >
                    {{ item.mark }}
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="truncate txt-label font-medium text-neutral-text">{{ item.name }}</p>
                    <p class="mt-1 txt-caption text-neutral-text-subtle">
                      {{ item.detail }} · Qty {{ item.quantity }}
                    </p>
                  </div>
                  <span class="txt-label font-medium tabular-nums text-neutral-text">{{
                    item.price
                  }}</span>
                </li>
              </ul>
            </UICardBase>
          </div>
          <aside class="grid gap-6" aria-label="Order information">
            <UICardBase variant="default" intent="neutral" size="md">
              <h2 class="txt-h6 text-neutral-text">Order summary</h2>
              <dl class="mt-5 grid gap-3 txt-label">
                <div class="flex justify-between gap-3">
                  <dt class="text-neutral-text-subtle">Subtotal</dt>
                  <dd class="m-0 tabular-nums">$112.00</dd>
                </div>
                <div class="flex justify-between gap-3">
                  <dt class="text-neutral-text-subtle">Shipping</dt>
                  <dd class="m-0">Free</dd>
                </div>
                <div class="flex justify-between gap-3">
                  <dt class="text-neutral-text-subtle">Tax</dt>
                  <dd class="m-0 tabular-nums">$9.24</dd>
                </div>
                <div
                  class="mt-1 flex justify-between gap-3 border-t border-neutral-border-subtle pt-4 font-semibold"
                >
                  <dt>Total paid</dt>
                  <dd class="m-0 tabular-nums">$121.24</dd>
                </div>
              </dl>
              <p class="mt-5 txt-caption text-neutral-text-subtle">
                Paid with Visa ending in
                <span class="font-medium text-neutral-text">4242</span>
              </p>
            </UICardBase>
            <UICardBase variant="default" intent="neutral" size="md">
              <h2 class="txt-h6 text-neutral-text">Shipping to</h2>
              <address class="mt-4 txt-label leading-6 text-neutral-text-subtle not-italic">
                Morgan Lee<br />1248 Garden Street, Apt 3<br />Brooklyn, NY 11222<br />United States
              </address>
              <UILink
                to="mailto:help@aurel.example"
                external
                target="_self"
                intent="primary"
                :ui="{ root: 'mt-4 inline-block txt-label' }"
                >Need help with this order?</UILink
              >
            </UICardBase>
            <div class="grid gap-3">
              <UIButton type="button" intent="neutral" variant="default" size="md"
                >Shop new arrivals</UIButton
              >
              <p class="m-0 text-center txt-caption text-neutral-text-subtle">
                Returns accepted through July 16, 2024.
              </p>
            </div>
          </aside>
        </div>
      </template>
      <UICardBase
        v-else
        intent="neutral"
        variant="subtle"
        class="min-h-105"
        :ui="{
          body: 'grid min-h-105 place-content-center justify-items-center px-4 py-10 text-center sm:px-6',
        }"
        aria-live="polite"
      >
        <template v-if="pageState === 'loading'">
          <span
            class="mb-4 size-8 animate-pulse rounded-full bg-neutral-fill-subtle motion-reduce:animate-none"
            aria-hidden="true"
          ></span>
          <h1 class="txt-h5 text-neutral-text">Loading your order</h1>
          <p class="mt-2 txt-label text-neutral-text-subtle">
            Just a moment while we gather the details.
          </p>
        </template>
        <template v-else-if="pageState === 'empty'">
          <span class="mb-4 txt-h4 text-neutral-text-muted" aria-hidden="true">—</span>
          <h1 class="txt-h5 text-neutral-text">Order not found</h1>
          <p class="mt-2 txt-label text-neutral-text-subtle">
            This order may have been removed or the link has expired.
          </p>
        </template>
        <template v-else>
          <h1 class="sr-only">We couldn’t load this order</h1>
          <UIAlert
            type="error"
            class="w-full max-w-xl text-left"
            title="We couldn’t load this order"
            description="Please try again in a little while."
          >
            <template #content>
              <UIButton
                class="mt-3"
                type="button"
                intent="neutral"
                variant="subtle"
                size="sm"
                @click="retry"
                >Try again</UIButton
              >
            </template>
          </UIAlert>
        </template>
      </UICardBase>
      <footer
        class="mt-10 border-t border-neutral-border-subtle pt-5 txt-caption text-neutral-text-subtle"
      >
        Aurel Studio <span class="px-1" aria-hidden="true">·</span> Thoughtfully made, for a long
        time.
      </footer>
    </div>
  </main>
</template>
