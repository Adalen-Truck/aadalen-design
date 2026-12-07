<script setup lang="ts">
import { ListRowCard, ListRowFigure, ListRowGroup, ListRowItem, ListRowThumb } from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
import scissorLift from "./ListsScissorLift.svg";

const machines = [
    { id: "0318", number: "BM-0318", model: "Linde H25T", meta: "2018 · 7 420 timer · Trondheim", price: "189 000 kr", photo: forklift },
    { id: "0322", number: "BM-0322", model: "Genie GS-1932", meta: "2020 · 655 timer · Orkanger", price: "74 500 kr", photo: scissorLift }
];
</script>

<template>
  <ListRowGroup label="Brukte maskiner til salgs">
    <ListRowItem
      v-for="m in machines"
      :key="m.id"
    >
      <ListRowCard
        :meta="m.meta"
        :reference="m.number"
        :title="m.model"
        :to="`/markedsplass/${m.id}`"
      >
        <template #lead>
          <ListRowThumb
            shape="landscape"
            :src="m.photo"
          />
        </template>
        <template #figures>
          <ListRowFigure
            emphasis="lead"
            label="Pris eks. mva."
            :value="m.price"
            width="lg"
          />
        </template>
      </ListRowCard>
    </ListRowItem>
  </ListRowGroup>
</template>
