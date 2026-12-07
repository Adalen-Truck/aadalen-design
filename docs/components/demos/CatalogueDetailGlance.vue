<script setup lang="ts">
import { DetailGlance, DetailGlanceItem } from "@aadalen/ui";
</script>

<template>
  <DetailGlance>
    <DetailGlanceItem
      label="Driftstimer"
      value="6 850"
    >
      <template #sub>
        Avlest 2. des
      </template>
    </DetailGlanceItem>
    <DetailGlanceItem
      label="Neste service"
      value="12. des"
    >
      <template #sub>
        Om 5 dager
      </template>
    </DetailGlanceItem>
    <DetailGlanceItem
      label="Leie per måned"
      value="14 900 kr"
    />
  </DetailGlance>
</template>
