<script setup lang="ts">
import { DetailFact, DetailFacts, DetailSection } from "@aadalen/ui";
</script>

<template>
  <!-- One section per column: each is its column's last, so no rule under it. -->
  <div class="grid gap-x-10 md:grid-cols-3">
    <div>
      <DetailSection
        size="sm"
        title="Stacked"
      >
        <DetailFacts>
          <DetailFact
            label="Ordrenummer"
            mono
            value="40213"
          />
          <DetailFact
            label="Kunde"
            value="Bygg & Anlegg AS"
          />
          <DetailFact
            empty
            label="Deres referanse"
            value="Ikke oppgitt"
          />
        </DetailFacts>
      </DetailSection>
    </div>

    <div>
      <DetailSection
        size="sm"
        title="Rows"
      >
        <DetailFacts layout="rows">
          <DetailFact
            label="Arbeid, 3,5 t"
            value="4 375 kr"
          />
          <DetailFact
            label="Deler"
            value="2 180 kr"
          />
          <DetailFact
            label="Kjøring"
            value="650 kr"
          />
          <DetailFact
            label="Sum eks. mva"
            value="7 205 kr"
          />
        </DetailFacts>
      </DetailSection>
    </div>

    <div>
      <DetailSection
        size="sm"
        title="Grid"
      >
        <DetailFacts layout="grid">
          <DetailFact
            label="Modell"
            value="Linde H25 D"
          />
          <DetailFact
            label="Serienr."
            mono
            value="H2X391F01234"
          />
          <DetailFact
            label="Årsmodell"
            value="2019"
          />
          <DetailFact
            label="Kapasitet"
            value="2 500 kg"
          />
        </DetailFacts>
      </DetailSection>
    </div>
  </div>
</template>
