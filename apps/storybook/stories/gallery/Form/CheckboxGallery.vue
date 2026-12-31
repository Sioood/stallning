<script setup lang="ts">
const intents = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
] as const
const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-col gap-8 p-4">
    <section class="flex flex-col gap-4">
      <h3 class="text-lg font-bold">States</h3>
      <div class="flex flex-wrap gap-6">
        <UIFormCheckbox label="Default" helper-text="With helper text" />
        <UIFormCheckbox label="Required" required />
        <UIFormCheckbox label="Disabled" disabled :model-value="true" />
        <UIFormCheckbox label="Invalid" invalid error="This field is required" />
        <UIFormCheckbox label="Indeterminate" model-value="indeterminate" />
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h3 class="text-lg font-bold">Intents</h3>
      <div class="flex flex-wrap gap-6">
        <UIFormCheckbox
          v-for="option in intents"
          :key="option"
          :intent="option"
          :label="option"
          :model-value="true"
        />
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h3 class="text-lg font-bold">Sizes</h3>
      <div class="flex flex-wrap items-end gap-6">
        <UIFormCheckbox
          v-for="option in sizes"
          :key="option"
          :size="option"
          :label="`${option} size`"
          :model-value="true"
        />
      </div>
    </section>
  </div>
</template>
