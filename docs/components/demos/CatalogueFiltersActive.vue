<script setup lang="ts">
import { ActiveFilterChips } from "@aadalen/ui";

const chips = [
    { key: "place", label: "Lokasjon: Orkanger" },
    { key: "year", label: "Årsmodell: 2018–2022" },
    { key: "hours", label: "Timer: under 5 000" }
];
</script>

<template>
  <ActiveFilterChips
    :chips="chips"
    reset-label="Nullstill filtre"
    wrap
  />
</template>
