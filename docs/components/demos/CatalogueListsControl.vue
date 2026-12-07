<script setup lang="ts">
import Button from "openvue/button";

import { ListRowCard, ListRowGroup, ListRowIcon, ListRowItem } from "@aadalen/ui";

const contacts = [
    { id: "1", name: "Kari Nordmann", role: "Innkjøpsansvarlig", phone: "917 22 384" },
    { id: "3", name: "Ingrid Moe", role: "Driftsleder", phone: "482 10 977" }
];
</script>

<template>
  <ListRowGroup label="Kontaktpersoner">
    <ListRowItem
      v-for="c in contacts"
      :key="c.id"
    >
      <ListRowCard
        :meta="c.phone"
        :reference="c.role"
        :title="c.name"
        :to="`/kunder/bygg-og-anlegg/kontakter/${c.id}`"
      >
        <template #lead>
          <ListRowIcon
            icon="pi pi-user"
            tone="neutral"
          />
        </template>
      </ListRowCard>
      <template #control>
        <Button
          :aria-label="`Rediger ${c.name}`"
          icon="pi pi-pencil"
          rounded
          severity="secondary"
          variant="text"
        />
      </template>
    </ListRowItem>
  </ListRowGroup>
</template>
