<script setup lang="ts">
import { DetailFact, DetailFacts } from "@aadalen/ui";
</script>

<template>
  <DetailFacts layout="rows">
    <DetailFact
      label="Merke og modell"
      value="Linde H25 D"
    />
    <DetailFact
      label="Serienummer"
      mono
      value="H2X391F01234"
    />
    <DetailFact
      label="Løftekapasitet"
      value="2 500 kg"
    />
    <DetailFact
      empty
      label="Påmontert utstyr"
      value="Ikke oppgitt"
    />
  </DetailFacts>
</template>
