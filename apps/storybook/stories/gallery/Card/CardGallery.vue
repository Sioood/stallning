<template>
  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
    <UICard
      class="h-full"
      intent="neutral"
      trailing-icon="tabler:sparkles"
      subtitle="VOL. 01 / PHASE 1"
      title="Signals overview"
      description="A compact editorial panel with distinct reading order and precise dividers."
      tag="ON TRACK"
    >
      <template #header>
        <span>01 / PROJECT STATUS</span>
      </template>

      <div
        class="mt-1 grid grid-cols-[auto_1fr] items-baseline gap-x-4 border-t border-neutral-border-subtle pt-3"
      >
        <span class="font-mono text-3xl font-semibold tabular-nums">84</span>
        <span class="txt-caption text-neutral-text-subtle">Signals resolved this week</span>
      </div>
    </UICard>

    <UICard
      class="h-full"
      intent="neutral"
      leading-icon="tabler:wave-sine"
      subtitle="VOLUME 02 / SIGNAL 18"
      title="Long-form reading"
      description="A more spacious size with a hairline frame and a quiet metadata rail."
      tag="REVIEW"
      size="lg"
      variant="subtle"
      :card-base-ui="{ body: 'h-full' }"
    >
      <template #header>
        <span>02 / FIELD NOTE</span>
      </template>

      <p class="max-w-prose leading-relaxed">
        Card descriptions remain readable at narrow widths, wrap long content, and keep metadata in
        the card’s normal flow.
      </p>
    </UICard>

    <UICard
      class="h-full"
      intent="primary"
      element-intent="accent"
      size="sm"
      subtitle="QUEUE / 03"
      title="Incoming traces"
      description="A dense, high-priority panel with the same clear structure."
      tag="LIVE"
      variant="strong"
      :card-base-ui="{ body: 'h-full' }"
    >
      <template #header>
        <span>03 / ACTIVE QUEUE</span>
      </template>

      <template #footer>
        <span>Updated 2 minutes ago</span>
      </template>
    </UICard>

    <UICard
      class="h-full"
      intent="neutral"
      variant="inverse"
      subtitle="ARCHIVE / 04"
      title="Historical signal"
      description="An inverse surface completes the frame system without changing the card contract."
      tag="CLOSED"
      :card-base-ui="{ body: 'h-full' }"
    >
      <template #header>
        <span>04 / ARCHIVE</span>
      </template>
    </UICard>
  </div>
</template>
