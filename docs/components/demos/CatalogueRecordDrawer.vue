<script setup lang="ts">
import { DetailFact, DetailFacts, DetailStatusBadge } from "@aadalen/ui";

// A still picture of the drawer for the catalogue: the list dimmed on the left,
// the record's panel over it on the right.
</script>

<template>
  <div class="relative flex h-[300px] overflow-hidden rounded-card border border-border bg-canvas">
    <div class="flex flex-1 flex-col gap-2 p-4">
      <div
        v-for="model in ['Linde H25', 'Linde E20', 'Genie GS-1932', 'JLG 450AJ', 'Manitou MT 1440']"
        :key="model"
        class="rounded-control bg-paper px-3 py-2 text-sm text-text"
      >
        {{ model }}
      </div>
    </div>
    <div class="absolute inset-0 bg-scrim" />
    <div class="absolute inset-y-0 right-0 flex w-[62%] flex-col bg-(--detail-surface) shadow-drawer">
      <div class="flex h-11 items-center gap-2 px-3 text-text-3">
        <i class="pi pi-chevron-up text-xs" />
        <i class="pi pi-chevron-down text-xs" />
        <span class="text-meta">2 av 5</span>
        <span class="flex-1" />
        <i class="pi pi-window-maximize text-xs" />
        <i class="pi pi-times text-xs" />
      </div>
      <div class="px-5">
        <p class="font-display text-h2 font-semibold text-text">
          Linde E20
        </p>
        <div class="mt-2 mb-3">
          <DetailStatusBadge
            label="Ledig"
            tone="ok"
          />
        </div>
        <DetailFacts layout="rows">
          <DetailFact
            label="Lokasjon"
            value="Trondheim"
          />
          <DetailFact
            label="Timer"
            value="2 140"
          />
        </DetailFacts>
      </div>
    </div>
  </div>
</template>
