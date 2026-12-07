<script setup lang="ts">
import { DetailActionRow } from "@aadalen/ui";
</script>

<template>
  <div>
    <DetailActionRow
      icon="pi pi-map-marker"
      label="Leveringsadresse"
      value="Sluppenvegen 10, 7037 Trondheim"
    />
    <DetailActionRow
      icon="pi pi-envelope"
      label="E-post"
      value="service@aadalen.no"
    />
    <DetailActionRow
      icon="pi pi-building"
      label="Kunde"
      value="Bygg & Anlegg AS"
    />
  </div>
</template>
