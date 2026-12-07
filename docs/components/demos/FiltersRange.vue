<script setup lang="ts">
import { computed, ref } from "vue";

import { FilterRange } from "@aadalen/ui";

const yearFrom = ref("2022");
const yearTo = ref("2018");
const hoursFrom = ref("");
const hoursTo = ref("5000");

// The page judges the pair; FilterRange only shows the verdict.
const yearError = computed(() => (yearFrom.value && yearTo.value && Number(yearFrom.value) > Number(yearTo.value)
    ? "«Fra» kan ikke være høyere enn «til»."
    : undefined));
</script>

<template>
  <div class="grid max-w-[24rem] gap-4">
    <FilterRange
      v-model:from="yearFrom"
      v-model:to="yearTo"
      :error="yearError"
      from-label="Fra"
      label="Årsmodell"
      to-label="Til"
    />
    <FilterRange
      v-model:from="hoursFrom"
      v-model:to="hoursTo"
      from-label="Fra timer"
      label="Timer"
      to-label="Til timer"
    />
  </div>
</template>
