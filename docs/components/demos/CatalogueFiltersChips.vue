<script setup lang="ts">
import { FilterChips } from "@aadalen/ui";

const options = [
    { label: "Alle", value: "alle", count: 14 },
    { label: "Venter på deg", value: "venter", count: 3, attention: true },
    { label: "Godkjent", value: "godkjent", count: 9 },
    { label: "Avvist", value: "avvist", count: 2 }
];
</script>

<template>
  <FilterChips
    model-value="alle"
    :options="options"
  />
</template>
