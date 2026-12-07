<script setup lang="ts">
import Button from "openvue/button";

import { ListRowCard, ListRowGroup, ListRowIcon, ListRowItem, notifyInfo } from "@aadalen/ui";

type Contact = { id: string; name: string; role?: string; phone?: string };

// One contact has no role and no phone: `uniform` keeps its row as tall as the others.
const contacts: Contact[] = [
    { id: "1", name: "Kari Nordmann", role: "Innkjøpsansvarlig", phone: "917 22 384" },
    { id: "2", name: "Ola Haugen" },
    { id: "3", name: "Ingrid Moe", role: "Driftsleder", phone: "482 10 977" }
];
</script>

<template>
  <ListRowGroup
    :count="contacts.length"
    heading="Kontaktpersoner"
    uniform
  >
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
          @click="notifyInfo(`Her åpnes skjemaet for ${c.name}.`)"
        />
      </template>
    </ListRowItem>
  </ListRowGroup>
</template>
