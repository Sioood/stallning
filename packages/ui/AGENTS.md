# @stallning/ui

Nuxt 4 design-system layer (`extends` `@stallning/nuxt-essentials`). Ark UI + Tailwind v4 + CVA + TanStack Form + Zod. Components auto-import as `UI*`.

Guides: [component development](../../docs/ai/component-development.md) · [Ark UI](../../docs/ai/ark-ui-components.md) · [testing](../../docs/ai/testing.md)

Storybook is the single design-system showcase/reference (`pnpm storybook` or `pnpm --filter @stallning/storybook-app dev`, port 6006); there is no separate showcase app. Component stories live beside sources as `*.stories.ts` (`Playground` + named stories); Gallery stories and fixtures live under `apps/storybook/stories/gallery/`; `Foundations/Tokens` covers palette, typography, surfaces, contrast audit, role index, and spacing.

## Public component discovery and API rules

- Existing public components and compositions are always first priority. Inspect co-located `*.stories.ts`, the SFC `<script setup>` props/types and public exports before creating anything; create a new component only when no equivalent exists, with an explicit justification.
- Do not discover names from gitignored generated `.nuxt/components.d.ts`. Use Storybook stories, SFC types/exports, and the `UI*` auto-import convention (explicit `~ui/app/components/...` imports outside `app/` or in Storybook page/preview SFCs).
- `Icon` is the global `@nuxt/icon` component, not `UIIcon`.
- `UIButton`: `variant` is `default | subtle | ghost` (not `solid`/`outline`); intents are `neutral | primary | secondary | accent | info | warning | error | success`; sizes are `sm | md | lg`.
- `UICardBase`: `size` is `sm | md | lg` (not `none`); `variant` is `default | subtle | strong | inverse`; intents are `neutral | primary | secondary | accent`; default `intent` is `neutral` (same as `UICard`). Fallthrough `class`/attrs (`id`, `data-*`, `aria-*`, listeners) bind to the card frame (`[data-slot="card"]`); use `ui.body` for body-only overrides. Header/footer subtle surfaces use the intent's subtle surface (`bg-{intent}-surface-subtle`), matching body subtle.
- `UICard`: `titleAs` sets the title heading tag (`h1`–`h6`, default `h3`); `subtitle`, `description`, `tag`, `elementIntent`, and `cardBaseUi` compose the card body.
- `UIAlert`: `type` and `intent` accept `neutral | info | success | warning | error`; `type` drives the semantic icon and intent; `title` is required.
- `UISwitch`: use `v-model` (`modelValue`), not `v-model:checked`.
- Form labels and accessible names:
  - `UIFormInput`: `label` renders a real `<label for>` via Ark Field; `id` sets the input id and label `for` (otherwise Ark generates a matching id). `ids` forwards Ark Field's `control`/`label`/`errorText`/`helperText` ids only — there is no `ids.input`; the input id comes from `id`. Fallthrough attrs (`aria-*`, `data-*`) bind to the input.
  - `UIFormTextarea`: same label and `id`/`ids` association as `UIFormInput`; `rows` and `autoresize` forward to the `<textarea>` (`autoresize` enables auto-growing via Ark Field).
  - `UIFormSearchInput`: `label` works (forwarded to `UIFormInput`); fallthrough attrs (`aria-label`, `id`, `class`, `data-*`, listeners) bind to the `role="searchbox"` input.
  - `UIFormSelect`: visible `label` renders a `<label>` that names the Ark trigger (label `for` targets the trigger id); in provider mode (`value` prop) the external machine owns the trigger id, so the label renders as plain text with an id and the trigger is named via `aria-labelledby` instead of `for`. `aria-label`/`aria-labelledby` on the component forward to the trigger. When rendering an external label, pass `ids.label` (plus an element with that id) or rely on `<label for>` matching the trigger id; without a label the placeholder/value text names the trigger. Options render in a listbox inside the content dialog; clear trigger target is 24px.
  - `UIFormCombobox`: `label`/`ids` (`ids.input`, `ids.label`) associate via Ark Field; provider mode (`value` prop) renders a non-labelling label; `ArrowDown` opens closed content and highlights the first option, `Enter` selects the highlighted option or an exact/filtered match; selection writes through the `value-change` path with the `maxSelection` guard (single write path).
  - `UIFormDatePicker` / `UIFormTagsInput`: labels associate via Ark Field (`ids.input`); provider mode or a tags-only layout with no input renders a non-labelling label.
  - `UIFormPhoneInput`: the country select is named by `phoneInput.country`.
  - `UIFormTreeView`: the visible label names the tree group, not one control (`labelAssociatesControl: false`).
  - `UIFormPinInput`: default per-input labels resolve `pinInput.inputLabel` with `{current}`/`{total}`; override with `translations.inputLabel`.
  - `UIFormInput` password toggle labels resolve `password.show` / `password.hide`.
  - Grouped `UIFormControlShell` fields: one visible label cannot name multiple grouped controls; name each control explicitly.
- i18n convention: component keys live in `packages/ui/i18n/locales/fr-FR/translations.yaml`; resolve with `te(key) ? t(key, params) : '<English fallback>'` so a missing key falls back to English instead of rendering the raw key. Text props that accept a key (e.g. `table.empty`, `downloadQRCode`, `fileUpload.*Text`) resolve via `$te`, otherwise render literal text. Component keys: `table.empty`, `table.scrollRegion`, `treeView.expand`/`collapse`/`toggle` (`{label}`), `pagination.previous`/`next`, `chip.action` (`{label}`), `theme.light`/`dark`/`system`, `chart.legend`/`axis`, `qrCode.label`, `progress.loading`/`value` (`{percent}`), `pinInput.inputLabel`, `fileUpload.dropzoneLabel`, `password.show`/`hide`, `input.searchPlaceholder`.
- `UITour`: pass the `useTour()` return value as the `tour` prop (the only Ark Root prop; other Ark labels go through `useTour({ translations })`). Optional `translations?: { close?: string }` names the close trigger and falls back to the `close` key.
- `UIProgress` / `UIProgressCircular`: visible `label` gets a stable id wired to the progressbar via `aria-labelledby`; the default `translations.value` resolves `progress.loading` / `progress.value` (`{percent}`) — override `translations.value` to customize the value text. `UIProgressCircular` forwards attrs/class/ids like `UIProgress`; reduced-motion disables indeterminate animations.
- `UITable`: an overflowing scroll container becomes `role="region"` + `tabindex="0"` with an accessible name from `table.scrollRegion` (override via `aria-label`); default empty text resolves `table.empty`.
- `UITabs`: navigation mode (plain links/buttons with `aria-current`, no tablist/tab/tabpanel semantics) is derived — `UITabs` sets `navigation` itself to `!renderContent && !$slots.default`, overriding any fallthrough `navigation` value. `UITabsTrigger` binds fallthrough attrs/listeners (`id`, `aria-*`, `data-*`, `title`, `@click`) in navigation mode as well as tab mode; internal links set the value then navigate once via the router fallback.
- `UIDrawer`: `restoreFocus` and `finalFocusEl` forward to Ark, and the component additionally restores focus on the presence exit (`exitcomplete`) after the focus trap releases, falling back to the opener element.
- `UIDivider`: renders `role="separator"` with `aria-orientation` matching `orientation`.
- `UICarousel`: dot indicators have a 24×24 px hit target (`size-6` outer button, 10px visual dot via `::before`).
- `UIFileUpload`: the dropzone accessible name resolves `fileUpload.dropzoneLabel`, distinct from the visible field label; `translations.dropzone` overrides it.
- `UIChip`: action button name resolves `chip.action` (`{label}`); `actionIcon` accepts `'tabler:x' | 'tabler:plus' | null` (default `'tabler:x'`); `null` renders a chip without an action icon.
- `UITreeView`: branch/checkbox names resolve `treeView.expand` / `collapse` / `toggle` (`{label}`).
- `UIPagination`: triggers are named from `pagination.previous` / `pagination.next`.
- Chart (`Chart/Axis`, `Chart/Legend`): `aria-label` resolves `chart.axis` / `chart.legend`; Axis renders `role="img"` and a `label` prop overrides the name.
- `UIQRCode`: default `aria-label` resolves `qrCode.label` (`label` prop overrides); `downloadLabel` accepts a key or text (default `downloadQRCode`).
- `UIToggleTheme`: labels resolve `theme.light` / `theme.dark` / `theme.system`.
- `UILink` forwards fallthrough attrs (`class`, `aria-*`, `data-*`, listeners); `to`, `external`, `intent`, `variant` (`default | ghost`) are the wrapper API.
- Interactive: Ark Root by default; pass `:value` (from `useXxx()`) for RootProvider; forward attrs via `splitArkAttrs`
- Style with semantic tokens + CVA + `cn()`; Tailwind full class strings only; optional `ui` slot overrides
- Forms: Zod → `useSchemaForm` / `<UIForm>`; icons `tabler:*`; images via `<NuxtImg>`
- Discriminated unions + `assertNever`; export types from `<script setup>`; `defineModel` for two-way state
- Prefer VueUse over custom DOM/reactivity helpers; Storybook stories co-located as `*.stories.ts` (`Playground` + named variant/state/keyboard stories with `play` assertions), Gallery fixtures/stories under `apps/storybook/stories/gallery/`. Showcase conventions: use real DS primitives (no hand-rolled cards/buttons/inputs/tables), interactive targets ≥24×24 px, reduced-motion for animated/overlay primitives, and verify touched stories with axe light/dark at 1280 and 320 in Chromium.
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
