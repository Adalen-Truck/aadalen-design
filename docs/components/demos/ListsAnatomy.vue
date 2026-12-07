<script setup lang="ts">
import {
    DetailStatusBadge, ListRowCard, ListRowFigure, ListRowGroup, ListRowItem, ListRowThumb,
    type DetailStatusTone
} from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
import scissorLift from "./ListsScissorLift.svg";

type Machine = {
    id: string
    number: string
    category: string
    model: string
    meta: string
    photo: string | null
    dayRate: string
    nextService: string | null
    status: { label: string; tone: DetailStatusTone }
};

const machines: Machine[] = [
    {
        id: "2041", number: "UT-2041", category: "Motvektstruck", model: "Linde H25T",
        meta: "2019 · 6 850 timer · Trondheim", photo: forklift,
        dayRate: "1 450 kr", nextService: "12.03.2027", status: { label: "Utleid", tone: "info" }
    },
    {
        id: "2107", number: "UT-2107", category: "Sakselift", model: "Genie GS-1932",
        meta: "2021 · 412 timer · Orkanger", photo: scissorLift,
        dayRate: "690 kr", nextService: "04.01.2027", status: { label: "Ledig", tone: "ok" }
    },
    {
        id: "1988", number: "UT-1988", category: "Bomlift", model: "JLG 450AJ",
        meta: "2017 · 3 378 timer · Steinkjer", photo: null,
        dayRate: "2 100 kr", nextService: "28.11.2026", status: { label: "Service forfalt", tone: "warn" }
    },
    {
        id: "2112", number: "UT-2112", category: "Teleskoptruck", model: "Manitou MT 1440 med svingbart gaffelaggregat og personkurv for arbeid i høyden",
        meta: "2022 · 1 587 timer · Orkanger", photo: null,
        dayRate: "2 450 kr", nextService: null, status: { label: "Ute av drift", tone: "danger" }
    }
];
</script>

<template>
  <ListRowGroup
    :count="machines.length"
    heading="Utleieparken"
  >
    <ListRowItem
      v-for="m in machines"
      :key="m.id"
    >
      <ListRowCard
        :chip="m.category"
        :meta="m.meta"
        :reference="m.number"
        :title="m.model"
        :to="`/utleie/maskiner/${m.id}`"
      >
        <template #lead>
          <ListRowThumb
            placeholder-icon="pi pi-truck"
            :src="m.photo"
          />
        </template>
        <template #figures>
          <ListRowFigure
            emphasis="strong"
            label="Dagspris"
            :value="m.dayRate"
          />
          <ListRowFigure
            label="Neste service"
            :value="m.nextService"
          />
        </template>
        <template #status>
          <DetailStatusBadge
            :label="m.status.label"
            :tone="m.status.tone"
          />
        </template>
      </ListRowCard>
    </ListRowItem>
  </ListRowGroup>
</template>
