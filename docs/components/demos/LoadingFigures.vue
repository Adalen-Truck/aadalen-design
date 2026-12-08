<script setup lang="ts">
import Button from "openvue/button";
import { ref } from "vue";

import { DetailGlance, DetailGlanceItem, SkeletonLine, SkeletonRegion } from "@aadalen/ui";

const loading = ref(true);

// An app's own key-figure tile: its label is known, only the figure waits.
const tiles = [
    { label: "Utleid nå", value: "42" },
    { label: "Ledige", value: "7" },
    { label: "Leieinntekt i år", value: "3,4 mill" }
];
</script>

<template>
  <div class="grid gap-5">
    <div>
      <Button
        :label="loading ? 'Show the figures' : 'Load again'"
        severity="secondary"
        size="small"
        variant="outlined"
        @click="loading = !loading"
      />
    </div>

    <!-- The kit's key figures: one prop. -->
    <DetailGlance
      :loading="loading"
      variant="cards"
    >
      <DetailGlanceItem
        icon="pi pi-truck"
        label="Til utleie"
        tone="accent"
        value="61"
      />
      <DetailGlanceItem
        icon="pi pi-wrench"
        label="På verksted"
        tone="warn"
        value="5"
      />
      <DetailGlanceItem
        icon="pi pi-exclamation-triangle"
        label="Service forfalt"
        tone="danger"
        value="2"
      >
        <template #sub>
          eldste 12 dager
        </template>
      </DetailGlanceItem>
    </DetailGlance>

    <!-- An app's own tiles: a line in place of each figure, one announcement for the row. -->
    <SkeletonRegion
      :busy="loading"
      class="grid grid-cols-3 gap-3"
    >
      <div
        v-for="t in tiles"
        :key="t.label"
        class="rounded-card border border-border bg-paper px-3 py-2.5"
      >
        <div class="text-caption text-text-3">
          {{ t.label }}
        </div>
        <div class="font-mono text-h2">
          <SkeletonLine
            v-if="loading"
            width="4rem"
          />
          <template v-else>
            {{ t.value }}
          </template>
        </div>
      </div>
    </SkeletonRegion>
  </div>
</template>
