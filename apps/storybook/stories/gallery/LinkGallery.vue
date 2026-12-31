<template>
  <div class="flex max-w-prose flex-col gap-6">
    <section class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold">Link styles</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
        <UILink to="/test" intent="primary">Primary link</UILink>
        <UILink to="/test" intent="accent" variant="ghost">Quiet link</UILink>
        <UILink to="/test" intent="neutral">Neutral link</UILink>
        <UILink to="https://example.com">External link</UILink>
      </div>
    </section>
    <section class="flex flex-col gap-2">
      <h2 class="text-lg font-semibold">In text</h2>
      <p class="max-w-prose leading-relaxed">
        Links stay readable in longer copy thanks to the default underline, which separates
        interactive text from surrounding content without relying on colour alone. See the
        <UILink to="/test" intent="primary">link styles guide</UILink> for every variant. Reserve
        the quiet ghost variant for standalone links: it hides the underline at rest and restores it
        on hover and keyboard focus.
      </p>
    </section>
  </div>
</template>
