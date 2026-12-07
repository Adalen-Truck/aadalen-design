<script setup lang="ts">
import { FilterChips, ListToolbar } from "@aadalen/ui";

const options = [
    { label: "Alle", value: "alle", count: 9 },
    { label: "Ledig", value: "ledig", count: 3 },
    { label: "Utleid", value: "utleid", count: 4 }
];
</script>

<template>
  <ListToolbar
    count="9 maskiner"
    search=""
    search-label="Søk i maskiner"
    search-placeholder="Søk på nummer, modell, sted …"
  >
    <FilterChips
      model-value="alle"
      :options="options"
    />
  </ListToolbar>
</template>
