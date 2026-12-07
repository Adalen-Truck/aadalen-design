<script setup lang="ts">
import { ref } from "vue";
import Button from "openvue/button";

import { DetailActionRow, DetailEmpty, DetailFact, DetailFacts, DetailSection } from "@aadalen/ui";

const specsOpen = ref(false);
</script>

<template>
  <div>
    <DetailSection
      count="2"
      title="Kontaktpersoner"
    >
      <template #actions>
        <Button
          icon="pi pi-plus"
          label="Legg til"
          size="small"
          variant="text"
        />
      </template>
      <DetailActionRow
        icon="pi pi-user"
        label="Driftsleder"
        to="/kunder/bygg-og-anlegg/kontakter/1"
        value="Per Moen"
      />
      <DetailActionRow
        icon="pi pi-user"
        label="Innkjøp"
        to="/kunder/bygg-og-anlegg/kontakter/2"
        value="Ingrid Aune"
      />
    </DetailSection>

    <DetailSection
      note="valgfritt"
      title="Merknad til teknikeren"
    >
      <DetailEmpty text="Ingen merknad. Teknikeren ringer før oppmøte." />
    </DetailSection>

    <DetailSection
      v-model:open="specsOpen"
      collapsible
      count="14"
      title="Tekniske data"
    >
      <DetailFacts layout="rows">
        <DetailFact
          label="Egenvekt"
          value="3 870 kg"
        />
        <DetailFact
          label="Motor"
          value="Deutz TD 2.9 L4, 36 kW"
        />
        <DetailFact
          label="Dekk"
          value="Luft, 7.00-12 / 6.00-9"
        />
      </DetailFacts>
    </DetailSection>
  </div>
</template>
