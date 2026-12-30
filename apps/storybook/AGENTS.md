# @stallning/storybook-app

Application Package that hosts Storybook for `@stallning/ui` (design system) **and** `@stallning/web` app components. Storybook is the single showcase/reference for components, variants, states, interactive examples, page previews, and bento scenarios; there is no separate showcase app.

## Story surface

- UI component stories: `packages/ui/app/components/**/*.stories.ts` (`Playground` + named stories). Gallery stories live beside their fixtures under `apps/storybook/stories/gallery/**` (`*.stories.ts` + `*Gallery.vue`); `Foundations/Tokens` lives at `apps/storybook/stories/gallery/Foundations/Foundations.stories.ts` (`Palette`, `Typography`, `Surfaces`, `Contrast`, `RoleIndex`; its `meta.component` is the `PaletteGallery` fixture).
- Web stories: `apps/web/app/**/*.stories.ts` (e.g. `Web/Placeholder`).
- Page previews: `apps/storybook/stories/*Page.vue` + `*Page.stories.ts` (`Pages/...` titles, full-page scenarios; preserved legacy exception: `AccordionPage.stories.ts` keeps title `UI/Accordion/Accordion`).
- Bento scenarios: `apps/storybook/stories/bento/*Scenario.vue` + `*.stories.ts` (`Bento/...` titles), with `bentoShell` from `stories/bento/decorator.ts` and Storybook-owned `stories/bento/PreviewModuleShell.vue`. The preserved `stories/LoginScenario.stories.ts` and `stories/ProfileScenario.stories.ts` use the same `Bento/...` convention.
- Shared config/helpers: `@stallning/storybook`; `packages/ui/app/utils/storybook.ts` (`createUIMeta`, `createGalleryStory`).

## Conventions

- CSF3: `title`, `tags: ['autodocs']`, `parameters.docs.description.component`, and `layout` (`fullscreen` for page previews, `padded` for bento/component showcases). Component stories set `meta.component` to the real UI SFC; page/bento stories set it to their preview SFC.
- Page and bento preview SFCs explicitly import DS components from `~ui/app/components/...` by convention, even though Storybook's Vite `UI*` resolver also sees them; do not rely on Nuxt auto-imports there. Storybook provides `~ui/`, `~/`, `@/` aliases, Nuxt stubs (`Icon`, `NuxtLink`, `NuxtImg`, `ClientOnly`), i18n, and the light/dark toolbar.
- Preview SFCs under `apps/storybook/stories/**` are Storybook-owned. Do not move showcase-only components into `packages/ui/app/components/` (that directory auto-imports `UI*`). Add new scenarios here, never in a separate showcase app.
- Interactive stories use `play` from `storybook/test`. Preserve existing story titles/IDs when relocating; do not reuse component-story titles such as `UI/Dialog/Dialog` for new page/bento previews (`DialogPage` uses `Pages/Dialog`; the preserved `AccordionPage` title `UI/Accordion/Accordion` is a legacy exception).

## Commands and tests

- Main host: `pnpm storybook` or `pnpm --filter @stallning/storybook-app dev` → http://localhost:6006 (UI component stories, web stories, page previews, bento scenarios).
- Web-only host: `pnpm storybook:web` (`@stallning/web`, port 6007) serves web stories + UI component stories only; it does not include `apps/storybook/stories/**` page/bento previews.
- Story interaction tests: `pnpm --filter @stallning/storybook-app test:storybook` (Vitest browser + Playwright).
- Production build: `pnpm --filter @stallning/storybook-app build` (outputs `storybook-static`).
- Typecheck: `pnpm --filter @stallning/storybook-app check-types`.
