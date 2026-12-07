<script setup lang="ts">
import { DetailActionRow, DetailContact, notifyInfo } from "@aadalen/ui";
</script>

<template>
  <div class="grid gap-x-10 gap-y-6 md:grid-cols-2">
    <div>
      <DetailContact
        name="Per Moen"
        role="Driftsleder, Bygg & Anlegg AS"
      />
      <DetailActionRow
        href="tel:+4791234567"
        icon="pi pi-phone"
        label="Mobil"
        value="912 34 567"
      />
      <DetailActionRow
        href="mailto:per.moen@bygganlegg.no"
        icon="pi pi-envelope"
        label="E-post"
        value="per.moen@bygganlegg.no"
      />
    </div>
    <div>
      <DetailActionRow
        href="https://www.google.com/maps/search/Sluppenvegen+10+Trondheim"
        icon="pi pi-map-marker"
        label="Leveringsadresse"
        value="Sluppenvegen 10, 7037 Trondheim"
      />
      <DetailActionRow
        icon="pi pi-building"
        label="Kunde"
        to="/kunder/bygg-og-anlegg"
        value="Bygg & Anlegg AS"
      />
      <DetailActionRow
        button
        icon="pi pi-calendar-plus"
        value="Avtal levering"
        @click="notifyInfo('Åpner kalenderen')"
      />
      <DetailActionRow
        icon="pi pi-clock"
        label="Åpningstider"
        value="Man–fre 07:00–15:30"
      />
    </div>
  </div>
</template>
