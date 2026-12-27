<script setup lang="ts">
// oxlint-disable no-console
import { useAvatar, type AvatarStatusChangeDetails } from '@ark-ui/vue/avatar'

import type { MenuListEntry } from '@/utils/Components/Menu/entries'

const names = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing'] as const
const intents = ['neutral', 'primary', 'secondary', 'accent'] as const
const sizes = ['sm', 'md', 'lg'] as const

const externalAvatar = useAvatar({ ids: { root: 'ext-avatar-root' } })

const accountUser = { name: 'Marie Dupont' }

const accountMenuItems: MenuListEntry[] = [
  {
    items: [
      { label: 'Profile', to: '/previews', type: 'item', value: 'profile' },
      { label: 'Settings', to: '/previews/bento', type: 'item', value: 'settings' },
      { label: 'Billing', type: 'item', value: 'billing' },
      { label: 'Notifications', type: 'item', value: 'notifications' },
      { label: 'Help & support', to: '/previews', type: 'item', value: 'help' },
    ],
    label: accountUser.name,
    type: 'group',
  },
  { type: 'separator' },
  {
    customClass:
      'text-error-text data-[highlighted]:bg-error-fill-subtle-hover data-[disabled]:text-error-text-subtle',
    label: 'Sign out',
    type: 'item',
    value: 'sign-out',
  },
]
</script>

<template>
  <div class="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
    <section
      class="flex flex-col gap-4 rounded-2xl border border-current/10 bg-neutral-fill-subtle/30 p-4"
    >
      <h3 class="txt-label font-semibold">Basic</h3>
      <div class="flex flex-wrap items-center gap-4">
        <UIAvatar
          v-for="name in names"
          :key="name"
          :name="name"
          @status-change="(d: AvatarStatusChangeDetails) => console.log('statusChange', name, d)"
        />
        <UIAvatar />
      </div>
    </section>

    <section
      class="flex flex-col gap-4 rounded-2xl border border-current/10 bg-neutral-fill-subtle/30 p-4"
    >
      <h3 class="txt-label font-semibold">Intents</h3>
      <div class="flex flex-wrap gap-4">
        <UIAvatar v-for="intent in intents" :key="intent" :intent name="Intent demo" />
      </div>
    </section>

    <section
      class="flex flex-col gap-4 rounded-2xl border border-current/10 bg-neutral-fill-subtle/30 p-4"
    >
      <h3 class="txt-label font-semibold">Sizes</h3>
      <div class="flex flex-wrap items-end gap-4">
        <UIAvatar v-for="size in sizes" :key="size" :size name="Size demo" />
      </div>
    </section>

    <section
      class="flex flex-col gap-4 rounded-2xl border border-current/10 bg-neutral-fill-subtle/30 p-4"
    >
      <h3 class="txt-label font-semibold">Letters only</h3>
      <UIAvatar name="Jane Doe" letters-only />
      <UIAvatar letters-only />
    </section>

    <section
      class="flex flex-col gap-4 rounded-2xl border border-current/10 bg-neutral-fill-subtle/30 p-4"
    >
      <h3 class="txt-label font-semibold">Custom src</h3>
      <UIAvatar name="Broken" src="https://example.invalid/not-found.png" />
    </section>

    <section
      class="flex flex-col gap-4 rounded-2xl border border-current/10 bg-neutral-fill-subtle/30 p-4"
    >
      <h3 class="txt-label font-semibold">Context</h3>
      <UIAvatar name="Context user" :ui="{ image: 'rounded-full', root: 'overflow-visible' }">
        <UIAvatarContext v-slot="ctx">
          <p
            class="txt-caption absolute top-1/2 left-full z-10 ml-2 -translate-y-1/2 rounded-md bg-neutral-fill-subtle px-2 py-1 whitespace-nowrap text-neutral-text-subtle"
          >
            Image loaded: {{ ctx.loaded }}
          </p>
        </UIAvatarContext>
      </UIAvatar>
    </section>

    <section
      class="flex flex-col gap-4 rounded-2xl border border-current/10 bg-neutral-fill-subtle/30 p-4"
    >
      <h3 class="txt-label font-semibold">RootProvider</h3>
      <UIAvatar :value="externalAvatar" name="Provider mode" />
    </section>

    <section
      class="flex flex-col gap-4 rounded-2xl border border-current/10 bg-neutral-fill-subtle/30 p-4"
    >
      <h3 class="txt-label font-semibold">Account menu</h3>
      <p class="txt-caption text-neutral-text-subtle">
        <code>UIAvatar</code> as a <code>UIMenu</code> trigger — profile, settings, billing,
        notifications, and help.
      </p>
      <UIMenu
        :items="accountMenuItems"
        :show-indicator="false"
        :portalled="false"
        :positioning="{ placement: 'bottom-end', gutter: 8 }"
        :ui="{
          trigger:
            'rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-text',
        }"
      >
        <template #trigger>
          <UIAvatar :name="accountUser.name" size="md" intent="primary" />
          <span class="sr-only">Account menu for {{ accountUser.name }}</span>
        </template>
      </UIMenu>
    </section>
  </div>
</template>
