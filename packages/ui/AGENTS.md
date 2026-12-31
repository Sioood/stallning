# @stallning/ui

Nuxt 4 design-system layer (`extends` `@stallning/nuxt-essentials`). Ark UI + Tailwind v4 + CVA + TanStack Form + Zod. Components auto-import as `UI*`.

Guides: [component development](../../docs/ai/component-development.md) · [Ark UI](../../docs/ai/ark-ui-components.md) · [testing](../../docs/ai/testing.md)

Storybook is the single design-system showcase/reference (`pnpm storybook` or `pnpm --filter @stallning/storybook-app dev`, port 6006); there is no separate showcase app. Component stories live beside sources as `*.stories.ts` (`Playground` + named stories); Gallery stories and fixtures live under `apps/storybook/stories/gallery/`; `Foundations/Tokens` covers palette, typography, surfaces, contrast audit, role index, and spacing.

## Public component discovery and API rules

- Existing public components and compositions are always first priority. Inspect co-located `*.stories.ts`, the SFC `<script setup>` props/types and public exports before creating anything; create a new component only when no equivalent exists, with an explicit justification.
- Do not discover names from gitignored generated `.nuxt/components.d.ts`. Use Storybook stories, SFC types/exports, and the `UI*` auto-import convention (explicit `~ui/app/components/...` imports outside `app/` or in Storybook page/preview SFCs).
- `Icon` is the global `@nuxt/icon` component, not `UIIcon`.
- `UIButton`: `variant` is `default | subtle | ghost` (not `solid`/`outline`); intents are `neutral | primary | secondary | accent | info | warning | error | success`; sizes are `sm | md | lg`.
- `UICardBase`: `size` is `sm | md | lg` (not `none`); `variant` is `default | subtle | strong | inverse`; intents are `neutral | primary | secondary | accent`; default `intent` is `neutral` (same as `UICard`). Fallthrough `class`/attrs bind to the card frame (`[data-slot="card"]`); use `ui.body` for body-only overrides.
- `UICard`: `titleAs` sets the title heading tag (`h1`–`h6`, default `h3`).
- `UIAlert`: `type` and `intent` accept `neutral | info | success | warning | error`; `type` drives the semantic icon and intent; `title` is required.
- `UISwitch`: use `v-model` (`modelValue`), not `v-model:checked`.
- Form labels and accessible names:
  - `UIFormInput`: `label` renders a real `<label for>` via Ark Field; `id`/`ids` are forwarded (explicit `id` sets both the input id and label `for`, otherwise Ark generates a matching id). Fallthrough attrs (`aria-*`, `data-*`) bind to the input.
  - `UIFormTextarea`: same label and `id`/`ids` association as `UIFormInput`; `rows` forwards to the `<textarea>` (there is no `autoresize` prop).
  - `UIFormSearchInput`: `label` works (forwarded to `UIFormInput`); fallthrough attrs (`aria-label`, `id`, `class`, `data-*`, listeners) bind to the `role="searchbox"` input.
  - `UIFormSelect`: visible `label` renders a `<label>` that names the Ark trigger (label `for` targets the trigger id); `aria-label`/`aria-labelledby` on the component forward to the trigger. When rendering an external label, pass `ids.label` (plus an element with that id) or rely on `<label for>` matching the trigger id; without a label the placeholder/value text names the trigger. Options render in a listbox inside the content dialog; clear trigger target is 24px.
  - Grouped `UIFormControlShell` fields: one visible label cannot name multiple grouped controls; name each control explicitly.
- `UIProgress` / `UIProgressCircular`: `label` is visible text only (i18n keys resolve) and no `aria-labelledby` links it to the progressbar; the progressbar accessible name/value string comes from `translations.value` (Ark defaults format the value) — pass `:translations="{ value: () => '…' }"` to name it.
- `UILink` forwards fallthrough attrs (`class`, `aria-*`, `data-*`, listeners); `to`, `external`, `intent`, `variant` (`default | ghost`) are the wrapper API.
- Interactive: Ark Root by default; pass `:value` (from `useXxx()`) for RootProvider; forward attrs via `splitArkAttrs`
- Style with semantic tokens + CVA + `cn()`; Tailwind full class strings only; optional `ui` slot overrides
- Forms: Zod → `useSchemaForm` / `<UIForm>`; icons `tabler:*`; images via `<NuxtImg>`
- Discriminated unions + `assertNever`; export types from `<script setup>`; `defineModel` for two-way state
- Prefer VueUse over custom DOM/reactivity helpers; Storybook stories co-located as `*.stories.ts` (`Playground` + named stories), Gallery fixtures/stories under `apps/storybook/stories/gallery/`
- Tests in `test/` (unit/component/visual); mutation on utils/composables (`pnpm mutation`)

## Colour tokens are generated — never hand-edit them

`app/assets/css/main.css` contains ~1800 generated declarations between
`/* @generated <region>:start|:end */` markers (raw palettes, semantic aliases, and the
role tokens for light + both dark blocks). Editing them by hand is how the palette drifted
before.

```bash
pnpm --filter @stallning/ui tokens         # regenerate
pnpm --filter @stallning/ui tokens:check   # verify (also runs in CI via verify.sh tokens)
```

- Source of truth: `scripts/tokens.config.ts` — one contrast **ladder**, a hue/saturation
  profile per family, and a role→stop map per theme. Because every family shares the ladder,
  a given stop carries the same contrast in every family.
- `dark` is **not** a mirror of `light`: text and border roles are pitched differently so both
  themes clear their WCAG floors from the same eleven stops.
- Floors are asserted in `test/tokens/contrast.test.ts` — a value change that drops any
  text/surface pair below AA fails the unit suite.
- The generator also emits `app/components/Foundations/token-index.generated.ts` (which roles
  read each stop), consumed by `apps/storybook/stories/gallery/Foundations/RoleIndexGallery.vue` and shown in the
  `Foundations/Tokens` → `RoleIndex` Storybook story.
- Scalars (radius, type scale, elevation, motion, z-index, scrim) are hand-written in the same
  `@theme` block, outside the markers.

**Type scale:** `txt-label` (0.875rem) is the **control** size and `txt-base` (1rem) is **prose**.
Size ramps must be strictly monotonic — `test/utils/button-variants.test.ts` guards this for
Button, and every `sm`/`md`/`lg` map in the library currently satisfies it.
