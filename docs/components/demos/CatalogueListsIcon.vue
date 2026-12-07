<script setup lang="ts">
import { ListRowCard, ListRowGroup, ListRowIcon, ListRowItem } from "@aadalen/ui";
</script>

<template>
  <ListRowGroup label="Lokasjoner">
    <ListRowItem>
      <ListRowCard
        meta="Heggstadmoen 12, 7080 Heimdal"
        title="Lager Trondheim"
        to="/lokasjoner/trondheim"
      >
        <template #lead>
          <ListRowIcon icon="pi pi-warehouse" />
        </template>
      </ListRowCard>
    </ListRowItem>
    <ListRowItem>
      <ListRowCard
        meta="Grønøra 8, 7300 Orkanger"
        title="Byggeplass Grønøra"
        to="/lokasjoner/gronora"
      >
        <template #lead>
          <ListRowIcon icon="pi pi-map-marker" />
        </template>
      </ListRowCard>
    </ListRowItem>
  </ListRowGroup>
</template>
