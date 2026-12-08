<script setup lang="ts">
import { DetailGlance, DetailGlanceItem } from "@aadalen/ui";
</script>

<template>
  <DetailGlance
    loading
    variant="cards"
  >
    <DetailGlanceItem
      icon="pi pi-truck"
      label="Til utleie"
      tone="accent"
    />
    <DetailGlanceItem
      icon="pi pi-wrench"
      label="På verksted"
      tone="warn"
    />
  </DetailGlance>
</template>
