<script setup lang="ts">
import symbol from "../../../logo/aadalen-symbol.png";

const rows = [
    { label: "A. Ådalen AB", description: "Org: 559123456 · 3 ansatte", initials: "A." },
    { label: "Ådalen Truck AS", description: "Org: 988509795 · 19 ansatte", image: symbol, chosen: true },
    { label: "Ådalen Utleie AS", description: "Org: 930457361 · 10 ansatte", image: symbol }
];
</script>

<template>
  <!-- A still of the open list: the live one is on the page. -->
  <div class="flex flex-col items-start gap-1.5 bg-canvas p-4">
    <span class="rich-select-trigger w-64">
      <img
        alt=""
        class="size-6 rounded-control object-contain"
        :src="symbol"
      >
      <span class="flex-1 truncate font-semibold">Ådalen Truck AS</span>
      <i
        aria-hidden="true"
        class="pi pi-chevron-down text-xs text-text-3"
      />
    </span>
    <div class="w-80 overflow-hidden rounded-card border border-border bg-paper shadow-hero">
      <p class="rich-select-header">
        Dine bedrifter
      </p>
      <div class="p-1.5">
        <div
          v-for="row in rows"
          :key="row.label"
          class="rich-select-option"
          :data-active="row.chosen || undefined"
        >
          <img
            v-if="row.image"
            alt=""
            class="size-7 rounded-control object-contain"
            :src="row.image"
          >
          <span
            v-else
            class="flex size-7 items-center justify-center rounded-control bg-ink text-micro font-semibold text-paper"
          >{{ row.initials }}</span>
          <span class="flex min-w-0 flex-1 flex-col">
            <span class="truncate font-semibold text-text">{{ row.label }}</span>
            <span class="truncate text-xs text-text-3">{{ row.description }}</span>
          </span>
          <i
            aria-hidden="true"
            class="pi pi-check text-sm text-accent"
            :class="{ invisible: !row.chosen }"
          />
        </div>
      </div>
      <div class="rich-select-footer">
        <span class="rich-select-action">
          <i
            aria-hidden="true"
            class="pi pi-globe text-text-3"
          />
          Administrer alle bedrifter
        </span>
      </div>
    </div>
  </div>
</template>
