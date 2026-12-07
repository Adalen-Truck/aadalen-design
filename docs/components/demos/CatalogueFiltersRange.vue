<script setup lang="ts">
import { FilterRange } from "@aadalen/ui";
</script>

<template>
  <div class="grid max-w-[22rem] gap-4">
    <FilterRange
      from="2018"
      label="Årsmodell"
      to="2022"
    />
    <FilterRange
      error="«Fra» kan ikke være høyere enn «til»."
      from="5000"
      label="Timer"
      to="2000"
    />
  </div>
</template>
