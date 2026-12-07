<script setup lang="ts">
import Button from "openvue/button";

const options = [
    { label: "Ådalen Oslo", count: 46, checked: true },
    { label: "Ådalen Trondheim", count: 21 },
    { label: "Ådalen Bergen", count: 17 }
];
</script>

<template>
  <!-- A still of a single-choice picker with «Tøm»: the live one slides up from the bottom. -->
  <div class="relative mx-auto h-[290px] w-full max-w-[360px] overflow-hidden rounded-card border border-border bg-canvas">
    <div class="absolute inset-0 bg-ink/40" />
    <div class="absolute inset-x-0 bottom-0 flex flex-col rounded-t-sheet bg-paper px-4 pb-4">
      <span class="mx-auto mt-[11px] mb-1 h-[5px] w-10 rounded-full bg-border" />
      <div class="flex items-center justify-between pb-2">
        <p class="font-display text-h3 text-text">
          Lokasjon
        </p>
        <i
          aria-hidden="true"
          class="pi pi-times text-sm text-text-3"
        />
      </div>
      <div
        v-for="option in options"
        :key="option.label"
        class="flex items-center justify-between gap-3 px-3 py-3 text-[15px]"
        :class="option.checked ? 'text-text' : 'text-text-2'"
      >
        <span>{{ option.label }}</span>
        <span class="flex items-center gap-3">
          <span class="text-[13px] tabular-nums text-text-3">{{ option.count }}</span>
          <i
            v-if="option.checked"
            aria-hidden="true"
            class="pi pi-check text-accent"
          />
        </span>
      </div>
      <Button
        class="mt-2 w-full"
        label="Tøm"
        severity="secondary"
        variant="outlined"
      />
    </div>
  </div>
</template>
