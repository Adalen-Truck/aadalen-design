<script setup lang="ts">
import { computed, ref } from "vue";

import { DetailStatusBadge, ListRowCard, ListRowFigure, ListRowGroup, ListRowItem, ListRowThumb } from "@aadalen/ui";

import forklift from "./ListsForklift.svg";

// Two figures (7rem each) and a status (9rem), each with its 1rem gap: 27rem
// of columns. With the 21rem the text keeps, this card folds below 48rem.
const FOLDS_BELOW = 48;

const width = ref(36);

const frames = computed(() => [
    { label: `${width.value}rem — drag the slider`, width: width.value },
    { label: "20rem — a phone, a side column", width: 20 },
    { label: "56rem — the page's main column", width: 56 }
]);
</script>

<template>
  <div class="grid grid-cols-[minmax(0,1fr)] gap-5">
    <label class="flex flex-wrap items-center gap-3 text-sm text-text-2">
      <span class="font-semibold text-text">Container width</span>
      <input
        v-model.number="width"
        class="w-56 accent-[var(--color-accent)]"
        max="64"
        min="18"
        type="range"
      >
      <span
        class="rounded-control px-2 py-0.5 text-xs font-semibold"
        :class="width >= FOLDS_BELOW ? 'bg-status-ok-bg text-status-ok-fg' : 'bg-sunken text-text-2'"
      >{{ width >= FOLDS_BELOW ? "Wide: the columns sit beside the text" : "Folded: the columns sit under the text" }}</span>
    </label>

    <div
      v-for="(frame, index) in frames"
      :key="index"
      class="grid max-w-full gap-2"
      :style="{ width: `${frame.width}rem` }"
    >
      <span class="font-mono text-xs text-text-3">{{ frame.label }}</span>
      <ListRowGroup :label="frame.label">
        <ListRowItem>
          <ListRowCard
            chip="Motvektstruck"
            meta="2019 · 6 850 timer · Trondheim"
            reference="UT-2041"
            title="Linde H25T"
            to="/utleie/maskiner/2041"
          >
            <template #lead>
              <ListRowThumb :src="forklift" />
            </template>
            <template #figures>
              <ListRowFigure
                emphasis="strong"
                label="Dagspris"
                value="1 450 kr"
              />
              <ListRowFigure
                label="Neste service"
                value="12.03.2027"
              />
            </template>
            <template #status>
              <DetailStatusBadge
                label="Utleid"
                tone="info"
              />
            </template>
          </ListRowCard>
        </ListRowItem>
      </ListRowGroup>
    </div>
  </div>
</template>
