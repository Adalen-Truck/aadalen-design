<script setup lang="ts">
import { computed, ref } from "vue";

import { OptionPickerSheet } from "@aadalen/ui";

const locations = [
    { label: "Ådalen Oslo", value: "oslo", count: 46 },
    { label: "Ådalen Trondheim", value: "trondheim", count: 21 },
    { label: "Ådalen Bergen", value: "bergen", count: 17 }
];
const brands = [
    { label: "Linde", value: "linde", count: 31 },
    { label: "Toyota", value: "toyota", count: 18 },
    { label: "Jungheinrich", value: "jungheinrich", count: 12 },
    { label: "Genie", value: "genie", count: 23 }
];

const locationOpen = ref(false);
const location = ref("oslo");
const brandOpen = ref(false);
const brand = ref<string[]>(["linde", "toyota"]);

const locationLabel = computed(() => locations.find(option => option.value === location.value)?.label ?? "Alle lokasjoner");
const brandLabel = computed(() => brand.value.length ? `Merke: ${brand.value.length} valgt` : "Alle merker");
</script>

<template>
  <div class="flex flex-wrap gap-2 bg-canvas p-4">
    <button
      class="nav-chip"
      type="button"
      @click="locationOpen = true"
    >
      <i
        aria-hidden="true"
        class="pi pi-map-marker text-[12px] text-text-3"
      />
      {{ locationLabel }}
      <i
        aria-hidden="true"
        class="pi pi-chevron-down text-[10px] text-text-3"
      />
    </button>
    <button
      class="nav-chip"
      type="button"
      @click="brandOpen = true"
    >
      {{ brandLabel }}
      <i
        aria-hidden="true"
        class="pi pi-chevron-down text-[10px] text-text-3"
      />
    </button>

    <!-- One choice: a tap picks it and closes the sheet. `clearable`: «Tøm»
         goes back to no location, which means all of them. -->
    <OptionPickerSheet
      v-model="locationOpen"
      v-model:selected="location"
      clear-label="Tøm"
      clearable
      :options="locations"
      title="Lokasjon"
    />
    <!-- Several: the choice is a draft until «Bruk». -->
    <OptionPickerSheet
      v-model="brandOpen"
      v-model:selected="brand"
      apply-label="Bruk"
      clear-label="Nullstill"
      multi
      :options="brands"
      title="Merke"
    />
  </div>
</template>
