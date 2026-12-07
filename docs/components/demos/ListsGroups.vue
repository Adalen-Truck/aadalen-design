<script setup lang="ts">
import { RouterLink } from "vue-router";

import {
    DetailStatusBadge, ListRowCard, ListRowFigure, ListRowGroup, ListRowIcon, ListRowItem,
    type DetailStatusTone
} from "@aadalen/ui";

type Order = { id: string; number: string; title: string; meta: string; estimate: string };
type Group = { heading: string; tone: DetailStatusTone; orders: Order[] };

const groups: Group[] = [
    {
        heading: "Venter på deler",
        tone: "warn",
        orders: [
            { id: "31352", number: "AO-31352", title: "Lekkasje hydraulikk, Manitou MT 1440", meta: "Fosen Betong AS · Rissa", estimate: "6 t" },
            { id: "31347", number: "AO-31347", title: "Bytte drivhjul, Linde T20", meta: "Coop Midt-Norge · Stjørdal", estimate: "2,5 t" }
        ]
    },
    {
        heading: "Planlagt",
        tone: "info",
        orders: [
            { id: "31330", number: "AO-31330", title: "Årlig kontroll, Linde H25T", meta: "Bygg & Anlegg AS · Heimdal", estimate: "3 t" },
            { id: "31361", number: "AO-31361", title: "Sakkyndig kontroll, Genie GS-1932", meta: "Trøndelag Elektro AS · Orkanger", estimate: "1,5 t" },
            { id: "31365", number: "AO-31365", title: "Service 1 000 timer, Still RX20-16", meta: "Steinkjer Bygg AS · Steinkjer", estimate: "4 t" }
        ]
    }
];
</script>

<template>
  <div class="grid gap-6">
    <ListRowGroup
      v-for="group in groups"
      :key="group.heading"
      :count="group.orders.length"
      :heading="group.heading"
    >
      <template #action>
        <RouterLink
          class="shrink-0 text-sm font-semibold text-accent hover:underline"
          to="/service"
        >
          Vis alle
        </RouterLink>
      </template>
      <ListRowItem
        v-for="o in group.orders"
        :key="o.id"
      >
        <ListRowCard
          hide-status-when-folded
          :meta="o.meta"
          :reference="o.number"
          :title="o.title"
          :to="`/service/${o.id}`"
        >
          <template #lead>
            <ListRowIcon icon="pi pi-wrench" />
          </template>
          <template #figures>
            <ListRowFigure
              label="Estimat"
              :value="o.estimate"
              width="xs"
            />
          </template>
          <template #status>
            <DetailStatusBadge
              :label="group.heading"
              :tone="group.tone"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
  </div>
</template>
