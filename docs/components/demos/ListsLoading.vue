<script setup lang="ts">
import Button from "openvue/button";
import { ref } from "vue";

import {
    DetailStatusBadge, ListRowCard, ListRowFigure, ListRowGroup, ListRowItem, ListRowSkeleton, ListRowThumb
} from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
import scissorLift from "./ListsScissorLift.svg";

const machines = [
    { id: "2041", number: "UT-2041", model: "Linde H25T", meta: "2019 · 6 850 timer · Trondheim", photo: forklift, rate: "1 450 kr", service: "12.03.2027" },
    { id: "2107", number: "UT-2107", model: "Genie GS-1932", meta: "2021 · 412 timer · Orkanger", photo: scissorLift, rate: "690 kr", service: "04.01.2027" },
    { id: "2093", number: "UT-2093", model: "Linde E20", meta: "2020 · 2 140 timer · Trondheim", photo: forklift, rate: "1 150 kr", service: "19.02.2027" }
];

// Toggle between the two to see that the list keeps its height.
const loading = ref(true);
</script>

<template>
  <div class="grid gap-3">
    <div>
      <Button
        :label="loading ? 'Show the cards' : 'Show the skeleton'"
        severity="secondary"
        size="small"
        variant="outlined"
        @click="loading = !loading"
      />
    </div>
    <!-- The skeleton matches the cards: a square lead, three lines, two figures and a status. -->
    <ListRowGroup
      v-if="loading"
      busy
    >
      <ListRowSkeleton
        :count="3"
        :figures="2"
        status
      />
    </ListRowGroup>
    <ListRowGroup
      v-else
      label="Maskiner"
    >
      <ListRowItem
        v-for="m in machines"
        :key="m.id"
      >
        <ListRowCard
          :meta="m.meta"
          :reference="m.number"
          :title="m.model"
          :to="`/utleie/maskiner/${m.id}`"
        >
          <template #lead>
            <ListRowThumb :src="m.photo" />
          </template>
          <template #figures>
            <ListRowFigure
              emphasis="strong"
              label="Dagspris"
              :value="m.rate"
            />
            <ListRowFigure
              label="Neste service"
              :value="m.service"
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
  </div>
</template>
