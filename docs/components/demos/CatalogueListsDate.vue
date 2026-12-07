<script setup lang="ts">
import { ListRowCard, ListRowDate, ListRowGroup, ListRowItem } from "@aadalen/ui";

const visits = [
    { id: "31330", number: "AO-31330", title: "Årlig kontroll, Linde H25T", meta: "Bygg & Anlegg AS · Heimdal", day: "14" },
    { id: "31352", number: "AO-31352", title: "Lekkasje hydraulikk", meta: "Fosen Betong AS · Rissa", day: "16" }
];
</script>

<template>
  <ListRowGroup label="Servicebesøk">
    <ListRowItem
      v-for="v in visits"
      :key="v.id"
    >
      <ListRowCard
        :meta="v.meta"
        :reference="v.number"
        :title="v.title"
        :to="`/service/${v.id}`"
      >
        <template #lead>
          <ListRowDate
            :day="v.day"
            month="des"
          />
        </template>
      </ListRowCard>
    </ListRowItem>
  </ListRowGroup>
</template>
