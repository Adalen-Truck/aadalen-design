<script setup lang="ts">
import { DetailStatusBadge, ListRowCard, ListRowFigure, ListRowGroup, ListRowIcon, ListRowItem } from "@aadalen/ui";

// Read-only: the operator sees their certificates, the training team issues them.
const certificates = [
    { id: "t1", class: "T1", title: "Palletruck og stablere", issued: "Ådalen Kurs · 2022", until: "Ingen utløp", tone: "ok", status: "Gyldig" },
    { id: "t4", class: "T4", title: "Motvektstruck", issued: "Ådalen Kurs · 2022", until: "Ingen utløp", tone: "ok", status: "Gyldig" },
    { id: "g4", class: "G4", title: "Løfteredskap, sikkerhetskurs", issued: "Ådalen Kurs · 2021", until: "02.2027", tone: "warn", status: "Fornyes snart" }
] as const;
</script>

<template>
  <ListRowGroup
    :count="certificates.length"
    heading="Sertifikater"
  >
    <ListRowItem
      v-for="c in certificates"
      :key="c.id"
    >
      <ListRowCard
        :meta="c.issued"
        plain
        :reference="c.class"
        :title="c.title"
      >
        <template #lead>
          <ListRowIcon icon="pi pi-id-card" />
        </template>
        <template #figures>
          <ListRowFigure
            label="Gyldig til"
            :value="c.until"
          />
        </template>
        <template #status>
          <DetailStatusBadge
            :label="c.status"
            :tone="c.tone"
          />
        </template>
      </ListRowCard>
    </ListRowItem>
  </ListRowGroup>
</template>
