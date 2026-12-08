<script setup lang="ts">
import Listbox from "openvue/listbox";
import { ref } from "vue";

const MASKINER = [
    { id: "m1", navn: "Linde H25", serienummer: "H2X391E01234" },
    { id: "m2", navn: "Linde H30", serienummer: "H2X392E00877" },
    { id: "m3", navn: "Genie GS-1932", serienummer: "GS3018A-41102" },
    { id: "m4", navn: "Genie Z-45", serienummer: "Z4518-9923" },
    { id: "m5", navn: "Still RX20-16", serienummer: "516216E00451" },
    { id: "m6", navn: "Toyota Traigo 48", serienummer: "7FBEST18-1120" }
];

const valgt = ref<string | null>("m3");
</script>

<template>
  <div class="flex max-w-sm flex-col gap-2">
    <span
      id="demo-maskin-label"
      class="text-sm font-semibold text-text"
    >Flytt til maskin</span>
    <Listbox
      v-model="valgt"
      aria-labelledby="demo-maskin-label"
      filter
      filter-placeholder="Søk i maskinene"
      list-style="max-height: 14rem"
      option-label="navn"
      option-value="id"
      :options="MASKINER"
    >
      <template #option="{ option }">
        <div class="flex w-full items-baseline justify-between gap-3">
          <span>{{ option.navn }}</span>
          <span class="font-mono text-meta text-text-3">{{ option.serienummer }}</span>
        </div>
      </template>
    </Listbox>
  </div>
</template>
