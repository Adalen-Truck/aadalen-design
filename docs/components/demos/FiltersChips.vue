<script setup lang="ts">
import Button from "openvue/button";
import Checkbox from "openvue/checkbox";
import { computed, ref } from "vue";

import { FilterChips } from "@aadalen/ui";

type Filter = "alle" | "venter" | "godkjent" | "avvist" | "utlopt";

// Customers' requests for a machine, as an internal list counts them.
const counts = ref({ venter: 3, godkjent: 9, avvist: 2, utlopt: 0 });
const filter = ref<Filter>("venter");
const hideEmpty = ref(true);

const options = computed(() => [
    { label: "Alle", value: "alle" as const, count: Object.values(counts.value).reduce((a, b) => a + b, 0) },
    // Waiting on the reader: the count is tinted while it is above zero and the chip is not selected.
    { label: "Venter på deg", value: "venter" as const, count: counts.value.venter, attention: true },
    { label: "Godkjent", value: "godkjent" as const, count: counts.value.godkjent },
    { label: "Avvist", value: "avvist" as const, count: counts.value.avvist },
    { label: "Utløpt", value: "utlopt" as const, count: counts.value.utlopt }
]);

// Categories the company coloured itself: data, so the colours are not tokens.
const kategori = ref("alle");
const kategorier = [
    { label: "Alle kategorier", value: "alle", count: 38 },
    { label: "HMS", value: "hms", count: 23, color: "#dc2626" },
    { label: "Kvalitet", value: "kvalitet", count: 14, color: "#f59e0b" },
    { label: "Miljø", value: "miljo", count: 1, color: "#16a34a" }
];

function approveAll (): void {
    counts.value = { ...counts.value, godkjent: counts.value.godkjent + counts.value.venter, venter: 0 };
}

function restore (): void {
    counts.value = { venter: 3, godkjent: 9, avvist: 2, utlopt: 0 };
}
</script>

<template>
  <div class="grid gap-5">
    <FilterChips
      v-model="filter"
      aria-label="Filtrer på status"
      :hide-empty="hideEmpty"
      :options="options"
    />
    <FilterChips
      v-model="kategori"
      aria-label="Filtrer på kategori"
      :options="kategorier"
    />
    <div class="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4 text-sm text-text-2">
      <label class="flex items-center gap-2">
        <Checkbox
          v-model="hideEmpty"
          binary
        />
        <code class="font-mono text-[13px]">hide-empty</code>
      </label>
      <Button
        :disabled="counts.venter === 0"
        label="Approve the three waiting"
        severity="secondary"
        size="small"
        variant="outlined"
        @click="approveAll"
      />
      <Button
        label="Start over"
        size="small"
        variant="text"
        @click="restore"
      />
    </div>
  </div>
</template>
