<template>
  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
    <UICardBase intent="neutral">
      <template #header>
        <UIButton class="-mt-4 -mb-3 -ml-5" size="sm" variant="subtle">Open summary</UIButton>
        <span>01 / DEFAULT PANEL</span>
      </template>

      <h2 class="txt-h4 mb-2 font-semibold tracking-tight">Card structure</h2>
      <p class="txt-label text-neutral-text-subtle">
        Header, body and footer remain independent slots with their own boundaries.
      </p>

      <template #footer>
        <span>BASE / 3 REGIONS</span>
      </template>
    </UICardBase>

    <UICardBase class="h-full" intent="neutral" variant="subtle" size="sm" :ui="{ body: 'h-full' }">
      <template #header>
        <span>02 / SUBTLE TRACE</span>
      </template>

      <p class="txt-label text-neutral-text-subtle">
        A lighter, solid hairline frame separates supporting information without adding visual
        weight.
      </p>
      <div class="flex justify-end">
        <UIButton class="-mr-4" size="sm" variant="subtle">Review trace</UIButton>
      </div>
    </UICardBase>

    <UICardBase class="h-full" intent="neutral" variant="strong" size="lg" :ui="{ body: 'h-full' }">
      <template #header>
        <span>03 / FOCUS RECORD</span>
      </template>

      <p class="txt-label text-neutral-text-subtle">
        A heavier outer rule marks a primary reading surface; spacing expands with the large size.
      </p>

      <template #footer>
        <UIButton class="-mt-3 -mb-4 -ml-7" size="sm" variant="subtle">Open queue</UIButton>
        <span>READ ONLY / 12:48 UTC</span>
      </template>
    </UICardBase>

    <UICardBase class="h-full" intent="neutral" variant="inverse" :ui="{ body: 'h-full' }">
      <template #header>
        <span>04 / ARCHIVE PANEL</span>
      </template>

      <p class="txt-label">
        The inverse treatment remains a full panel surface with an explicit monochrome contrast.
      </p>

      <template #footer>
        <span>ARCHIVE / RESTORE AVAILABLE</span>
        <UIButton class="-mt-3 -mr-5 -mb-4 ml-auto" size="sm" variant="subtle">Restore</UIButton>
      </template>
    </UICardBase>
  </div>
</template>
