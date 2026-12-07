<script setup lang="ts">
import { DetailStatusBadge, ListRowCard, ListRowFigure, ListRowGroup, ListRowItem, ListRowThumb } from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
import scissorLift from "./ListsScissorLift.svg";
</script>

<template>
  <ListRowGroup label="Maskiner">
    <ListRowItem>
      <ListRowCard
        chip="Motvektstruck"
        meta="2019 · 6 850 timer · Trondheim"
        reference="UT-2041"
        title="Linde H25T"
        to="/utleie/maskiner/2041"
      >
        <template #lead>
          <ListRowThumb :src="forklift" />
        </template>
        <template #figures>
          <ListRowFigure
            emphasis="strong"
            label="Dagspris"
            value="1 450 kr"
          />
        </template>
        <template #status>
          <DetailStatusBadge
            label="Utleid"
            tone="info"
          />
        </template>
      </ListRowCard>
    </ListRowItem>
    <ListRowItem>
      <ListRowCard
        chip="Sakselift"
        meta="2021 · 412 timer · Orkanger"
        reference="UT-2107"
        title="Genie GS-1932"
        to="/utleie/maskiner/2107"
      >
        <template #lead>
          <ListRowThumb :src="scissorLift" />
        </template>
        <template #figures>
          <ListRowFigure
            emphasis="strong"
            label="Dagspris"
            value="690 kr"
          />
        </template>
        <template #status>
          <DetailStatusBadge
            label="Ledig"
            tone="ok"
          />
        </template>
      </ListRowCard>
    </ListRowItem>
  </ListRowGroup>
</template>
