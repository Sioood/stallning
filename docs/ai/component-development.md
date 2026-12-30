# Component Development Guide

Guide for creating UI components in `@stallning/ui`.

There are two distinct types of components in this library:

- **Plain components** — pure Vue + CVA styling (e.g. `Badge`, `Alert`, `Divider`). No Ark UI.
- **Ark UI components** — interactive components built on Ark UI primitives (e.g. `Accordion`, `Menu`, `Switch`). See [`ark-ui-components.md`](./ark-ui-components.md) for the full Ark-specific guide.

---

## Check existing public components first

Existing public design-system components and compositions are always the first priority:

1. Inspect Storybook (`pnpm storybook` / `pnpm --filter @stallning/storybook-app dev`) and co-located stories (`packages/ui/app/components/**/*.stories.ts`).
2. Read the SFC `<script setup>` props/types and public exports. Discover components from stories/types, the `UI*` auto-import convention, and explicit `~ui/app/components/...` imports — not from the gitignored generated `.nuxt/components.d.ts`.
3. Reuse or compose the existing public component. Create a new component only when no equivalent exists; state the explicit justification in the change/story description.

`Icon` is `@nuxt/icon`'s global component, not `UIIcon`. Storybook is the single showcase: add component stories beside sources and page/bento previews under `apps/storybook/stories/**`, never a separate showcase app.

---

## Workflow

1. Check existing public components/Storybook first (above); create a component file in `packages/ui/app/components/` only when justified
2. Create a co-located Storybook story in `packages/ui/app/components/` (`Name.stories.ts`, `Playground` + named stories); Gallery stories and `*Gallery.vue` fixtures live under `apps/storybook/stories/gallery/`
3. Create component test in `packages/ui/test/components/`
4. Run mutation testing if adding utils/composables logic

---

## VueUse

Before writing custom logic for DOM events, refs, scroll, debounce, clipboard, storage, infinite scroll, drag-and-drop, or media queries — **search [VueUse](https://vueuse.org/functions.html) first**.

`@vueuse/nuxt` is provided by `@stallning/nuxt-essentials`; composables auto-import in `app/` directories (same as other Nuxt auto-imports).

### When to reach for VueUse

- Event listeners with cleanup → `useEventListener`
- Element/size refs → `useTemplateRef`, `useElementSize`
- Debounced inputs → `refDebounced`
- Scroll / infinite scroll → `useScroll`, `useInfiniteScroll`
- Clipboard / storage / breakpoints → `useClipboard`, `useLocalStorage`, `useBreakpoints`
- Sortable / DnD → `@vueuse/integrations` (`useSortable`) — add to the catalog when needed

### When not to

- Pure CVA styling and layout
- Ark UI state machines (`usePagination`, `useMenu`, …)
- TanStack Table/Form core logic — wrap VueUse only at the UI boundary (filters, resize handles, scroll containers)

### Reference in this repo

`UITable` helpers demonstrate the pattern: debounced filters (`refDebounced`), column resize listeners (`useEventListener`), pagination footer bridging, and Storybook stories for infinite scroll / row reorder.

For integrations, see [`@vueuse/integrations`](https://vueuse.org/integrations/README.html).

---

## Plain Component Template

```vue
<script setup lang="ts">
import { cva } from 'class-variance-authority'

import type { ClassValue } from 'vue'

type MyComponentIntent = 'neutral' | 'primary' | 'secondary' | 'accent'
type MyComponentSize = 'sm' | 'md' | 'lg'

const myComponentCVA = cva('base-classes', {
  variants: {
    intent: {
      neutral: 'text-neutral-text bg-neutral-fill-subtle',
      primary: 'text-primary-text bg-primary-fill-subtle',
      secondary: 'text-secondary-text bg-secondary-fill-subtle',
      accent: 'text-accent-text bg-accent-fill-subtle',
    } satisfies Record<MyComponentIntent, string>,
    size: {
      sm: 'px-2 py-1 txt-caption',
      md: 'px-3 py-1.5 txt-label',
      lg: 'px-4 py-2 txt-base',
    } satisfies Record<MyComponentSize, string>,
  },
})

export interface UIMyComponentSlots {
  root?: ClassValue
}

export interface MyComponentProps {
  intent?: MyComponentIntent
  size?: MyComponentSize
  ui?: Partial<UIMyComponentSlots>
}

const props = withDefaults(defineProps<MyComponentProps>(), {
  intent: 'neutral',
  size: 'md',
  ui: undefined,
})
</script>

<template>
  <div :class="cn(myComponentCVA({ intent: props.intent, size: props.size }), props.ui?.root)">
    <slot />
  </div>
</template>
```

---

## Styling Rules

- Use semantic tokens: `primary-fill`, `neutral-text-subtle`, `accent-border`
  (the base token **is** the default — there is no `-default` suffix)
- **Never** use raw colors (`red-500`, `#ff0000`)
- **Never** interpolate Tailwind classes: `bg-${color}-500` is forbidden
- Use `cn()` for all class merging — handles Vue reactive classes + tailwind-merge
- Every component exposes a `ui` prop for slot-level class overrides

### Intent System

All interactive components support four intents: `neutral`, `primary`, `secondary`, `accent`.
Use `satisfies Record<MyIntent, string>` on every CVA variant map to enforce exhaustiveness.

---

## Component Patterns

- Use `defineModel` for two-way bindings (`open`, `pressed`, `checked`, `modelValue`)
- Use `withDefaults` for all optional props — always include `ui: undefined` and object defaults
- Use `@/` alias under `app/` directories (Nuxt auto-alias); use `~ui/app/...` from outside
- Add a co-located `Name.stories.ts` (`Playground` + named stories) for Storybook; Gallery stories and `*Gallery.vue` fixtures live under `apps/storybook/stories/gallery/`
- Export interface types from `<script setup>` so consumers can import them

### Discriminated Unions

For multi-type variant entries (e.g. Menu items), use a literal `type` field:

```ts
interface ItemEntry {
  type: 'item'
  label: string
  value: string
}
interface SeparatorEntry {
  type: 'separator'
}
type Entry = ItemEntry | SeparatorEntry
```

Add `assertNever` in switch default branches:

```ts
import { assertNever } from '~nuxt-essentials/app/utils/assert-never'

switch (entry.type) {
  case 'item':
    return handleItem(entry)
  case 'separator':
    return handleSeparator(entry)
  default:
    assertNever(entry)
}
```

---

## File Naming

| Type             | Location                                                             | Convention                                   |
| ---------------- | -------------------------------------------------------------------- | -------------------------------------------- |
| Simple component | `app/components/Name.vue`                                            | PascalCase                                   |
| Feature folder   | `app/components/Name/index.vue`                                      | Folder + index                               |
| Sub-component    | `app/components/Name/Part.vue`                                       | Internal only                                |
| Storybook story  | `app/components/Name.stories.ts`                                     | CSF3: Playground + named stories             |
| Gallery story    | `apps/storybook/stories/gallery/Name.stories.ts` + `NameGallery.vue` | Optional Gallery showcase, Controls disabled |
| Page preview     | `apps/storybook/stories/NamePage.vue` + `.stories.ts`                | `Pages/...`, fullscreen                      |
| Bento scenario   | `apps/storybook/stories/bento/NameScenario.vue` + `.stories.ts`      | `Bento/...`, padded                          |
| Component test   | `test/components/Name.component.test.ts`                             | `.component.test.ts`                         |
| Unit test        | `test/utils/name.test.ts`                                            | `.test.ts`                                   |

---

## Form Input Patterns

### Static Prefix/Suffix

For fixed text prepended or appended to a field value, use the schema-level `prefix` and `suffix` options. These are applied **at submit time** — the user never sees them in the input, and `v-model` remains clean.

```ts
const fields: SchemaFieldsMap<FormValues> = {
  website: {
    as: UIFormInput,
    props: { label: 'Website', placeholder: 'example.com' },
    prefix: 'https://', // emitted as "https://example.com"
    slots: { leading: () => h('span', {}, 'https://') },
  },
  domain: {
    as: UIFormInput,
    props: { label: 'Domain', placeholder: 'mywebsite' },
    suffix: '.com', // emitted as "mywebsite.com"
    slots: { trailing: () => h('span', {}, '.com') },
  },
}
```

### Dynamic Prefix/Suffix

When the prefix or suffix depends on user selection (e.g. country code + phone number, currency symbol + amount), **create a dedicated component**. Slots alone cannot handle the two-way binding logic between interactive elements.

**Why a dedicated component is needed:**

1. It manages internal state for multiple sub-inputs (select + text input)
2. It combines values reactively before emitting to the parent form
3. Slots alone can't coordinate `v-model` sync between sibling controls

**Pattern: wrap `UIFormInput` and inject via `#inner-leading`**

```vue
<!-- PhoneInput.vue -->
<script setup lang="ts">
const internalCountryCode = ref<string[]>([])
const internalPhone = ref('')

// Sync combined value to parent v-model
watch([internalCountryCode, internalPhone], () => {
  const code = internalCountryCode.value[0]
  modelValue.value = code && internalPhone.value ? `${code} ${internalPhone.value}` : ''
})
</script>

<template>
  <UIFormInput v-model="internalPhone" type="tel">
    <template #inner-leading>
      <UIFormSelect
        v-model="internalCountryCode"
        :items="countryItems"
        :ui="{
          root: 'w-auto',
          trigger:
            'flex w-auto shrink-0 items-center rounded-l-md rounded-r-none border-0 bg-transparent',
        }"
      />
    </template>
  </UIFormInput>
</template>
```

The `#inner-leading` slot places the select **inside** the shell border, sharing a single visual container. Use `rounded-l-md rounded-r-none border-0` on the select trigger and `rounded-l-none border-l-0` on the input side to create a seamless joined appearance.

### Slot Placement Guide

| Slot              | Position              | Use case                           |
| ----------------- | --------------------- | ---------------------------------- |
| `#leading`        | Outside shell (left)  | Icon, label, standalone addon      |
| `#inner-leading`  | Inside shell (left)   | Prefix that shares border (select) |
| `#inner-trailing` | Inside shell (right)  | Password toggle, suffix icon       |
| `#trailing`       | Outside shell (right) | Button, standalone addon           |

---

## Storybook Convention

Storybook is the single design-system and web showcase/reference: component stories, page previews, bento scenarios, and interactive examples. Preserve existing `Playground` stories.

Storybook distinguishes **Docs** from individual **stories**:

| Surface        | Role                                                                                                            |
| -------------- | --------------------------------------------------------------------------------------------------------------- |
| **Docs**       | Autodocs page: props/description + every named story rendered as examples                                       |
| **Playground** | Controllable story — tweak props in the Controls panel                                                          |
| **Gallery**    | Optional rich multi-section `*Gallery.vue` showcase under `apps/storybook/stories/gallery/` — Controls disabled |

For component stories, set `meta.component` to the **real UI SFC** (not the gallery fixture) and tag with `autodocs`. Page previews (`apps/storybook/stories/NamePage.vue` + `NamePage.stories.ts`) use `Pages/...` titles, `layout: 'fullscreen'`, and their preview SFC as `component` (preserved exception: `AccordionPage.stories.ts` keeps `UI/Accordion/Accordion`); bento scenarios (`apps/storybook/stories/bento/NameScenario.vue` + `*.stories.ts`) use `Bento/...`, `layout: 'padded'`, and the `bentoShell` decorator. Preview SFCs explicitly import DS components from `~ui/app/components/...`; do not put showcase-only SFCs in `packages/ui/app/components` (auto-imported as `UI*`). Interactive stories use `play` from `storybook/test`. Add new scenarios under `apps/storybook/stories/**`, never a separate showcase app.

Controls are generated automatically from SFC props by `@stallning/storybook`'s own
`vue-component-meta` pipeline (`docgen.ts` + `argTypesEnhancer.ts`); the framework's built-in
docgen is disabled (`docgen: false` in `create-main-config.ts`) because it drops any SFC that
also exports types. Still set `args` when you want sensible defaults — but do **not** hand-write
`intent` / `size` / `variant` option lists, since each component narrows those unions differently.

```ts
// packages/ui/app/components/MyComponent.stories.ts
import MyComponent from './MyComponent.vue'

import type { Meta, StoryObj } from '@storybook/vue3'

const meta = {
  args: {
    intent: 'primary',
    size: 'md',
  },
  component: MyComponent,
  tags: ['autodocs'],
  title: 'UI/MyComponent',
} satisfies Meta<typeof MyComponent>

export default meta
type Story = StoryObj<typeof meta>

/** Controllable — primary Canvas entry. */
export const Playground: Story = {}
```

```ts
// apps/storybook/stories/gallery/MyComponent/MyComponent.stories.ts
import { createGalleryStory } from '../../../../../packages/ui/app/utils/storybook'

import MyComponentGallery from './MyComponentGallery.vue'

import type { Meta } from '@storybook/vue3'

const meta = {
  title: 'UI/MyComponent',
} satisfies Meta

export default meta

/** Multi-section showcase. */
export const Gallery = createGalleryStory(MyComponentGallery)
```

### Known DS prop and accessibility pitfalls

See the authoritative [public component discovery and API rules](../../packages/ui/AGENTS.md#public-component-discovery-and-api-rules) for variants/sizes, `UIAlert` type/intent, `UISwitch` `v-model`, per-component form-label mechanisms (`UIFormInput`, `UIFormSearchInput`, `UIFormSelect`, grouped `UIFormControlShell` fields), `UIProgress` accessible names, `UILink` attr forwarding, and `Icon` vs `UIIcon`. Component Storybook stories and SFC types remain the source of truth for current props; run `pnpm --filter @stallning/storybook-app test:storybook` for `play` interaction coverage (page/bento previews are shown by the main host `pnpm storybook` on port 6006; the web-only host on 6007 excludes them).

For components that need slots in Playground, provide a `render` function:

```ts
export const Playground: Story = {
  args: { content: 'Hello' },
  render: (args) => ({
    components: { MyComponent, UIButton: Button },
    setup: () => ({ args }),
    template: `
      <MyComponent v-bind="args">
        <template #trigger>
          <UIButton size="sm">Hover me</UIButton>
        </template>
      </MyComponent>
    `,
  }),
}
```

### Gallery content checklist

Every `*Gallery.vue` fixture should still cover:

1. **Basic usage** — default props, minimal setup
2. **Intents** — all applicable intent variants
3. **Sizes** — all size variants
4. **Controlled state** — `v-model` usage
5. **RootProvider mode** — external API via `useXxx()` hook (Ark components only)
6. **Disabled state** — component disabled behavior
7. **Emit listeners** — bind key Ark events with `console.log`
8. **Component-specific features** — unique behaviors

```vue
<script setup lang="ts">
import { useMyComponent } from '@ark-ui/vue/my-component'

const externalApi = useMyComponent({/* config */})
</script>

<template>
  <div class="flex flex-col gap-8 p-4">
    <section class="flex flex-col gap-2">
      <h3 class="text-lg font-bold">Basic</h3>
      <UIMyComponent @some-event="(d) => console.log('someEvent', d)" />
    </section>

    <section class="flex flex-col gap-2">
      <h3 class="text-lg font-bold">RootProvider mode</h3>
      <UIButton @click="externalApi.doSomething()">Trigger externally</UIButton>
      <UIMyComponent :value="externalApi" />
    </section>
  </div>
</template>
```
