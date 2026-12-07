<script setup lang="ts">
import { ListRowCard, ListRowGroup, ListRowIcon, ListRowItem } from "@aadalen/ui";

const orders = [
    { id: "31352", number: "AO-31352", title: "Lekkasje hydraulikk, Manitou MT 1440", meta: "Fosen Betong AS · Rissa" },
    { id: "31347", number: "AO-31347", title: "Bytte drivhjul, Linde T20", meta: "Coop Midt-Norge · Stjørdal" }
];
</script>

<template>
  <ListRowGroup
    :count="orders.length"
    heading="Venter på deler"
  >
    <template #action>
      <span class="shrink-0 text-sm font-semibold text-accent">Vis alle</span>
    </template>
    <ListRowItem
      v-for="o in orders"
      :key="o.id"
    >
      <ListRowCard
        :meta="o.meta"
        :reference="o.number"
        :title="o.title"
        :to="`/service/${o.id}`"
      >
        <template #lead>
          <ListRowIcon icon="pi pi-wrench" />
        </template>
      </ListRowCard>
    </ListRowItem>
  </ListRowGroup>
</template>
