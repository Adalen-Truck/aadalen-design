<script setup lang="ts">
import { ListRowCard, ListRowGroup, ListRowItem, ListRowThumb } from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
</script>

<template>
  <!-- One with a picture, one without: the placeholder keeps the column. -->
  <ListRowGroup label="Maskiner">
    <ListRowItem>
      <ListRowCard
        meta="2019 · Trondheim"
        reference="UT-2041"
        title="Linde H25T"
        to="/utleie/maskiner/2041"
      >
        <template #lead>
          <ListRowThumb :src="forklift" />
        </template>
      </ListRowCard>
    </ListRowItem>
    <ListRowItem>
      <ListRowCard
        meta="2017 · Steinkjer"
        reference="UT-1988"
        title="JLG 450AJ"
        to="/utleie/maskiner/1988"
      >
        <template #lead>
          <ListRowThumb placeholder-icon="pi pi-truck" />
        </template>
      </ListRowCard>
    </ListRowItem>
  </ListRowGroup>
</template>
