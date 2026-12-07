<script setup lang="ts">
import { DetailStatusBadge } from "@aadalen/ui";
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <DetailStatusBadge
      label="Fullført"
      tone="ok"
    />
    <DetailStatusBadge
      label="Planlagt"
      tone="info"
    />
    <DetailStatusBadge
      label="Venter på svar"
      tone="warn"
    />
    <DetailStatusBadge
      label="Forfalt"
      tone="danger"
    />
    <DetailStatusBadge
      label="Kansellert"
      tone="neutral"
    />
  </div>
</template>
