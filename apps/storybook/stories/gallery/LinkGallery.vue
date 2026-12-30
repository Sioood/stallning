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
        Links stay readable in longer copy, with a clear underline that separates interactive text
        from surrounding content. The quiet variant keeps the underline until hover or keyboard
        focus.
      </p>
    </section>
  </div>
</template>
