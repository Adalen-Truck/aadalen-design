<script setup lang="ts">
import AutoComplete, { type AutoCompleteCompleteEvent } from "openvue/autocomplete";
import { ref } from "vue";

type Kunde = { id: string; navn: string; sted: string };

const KUNDER: Kunde[] = [
    { id: "1", navn: "Bygg & Anlegg AS", sted: "Moelv" },
    { id: "2", navn: "Byggmester Hansen AS", sted: "Hamar" },
    { id: "3", navn: "Brødrene Dahl AS", sted: "Gjøvik" },
    { id: "4", navn: "Mjøsplast AS", sted: "Brumunddal" },
    { id: "5", navn: "Moelv Tre AS", sted: "Moelv" },
    { id: "6", navn: "Nortrafikk AS", sted: "Lillehammer" }
];

const kunde = ref<Kunde | null>(null);
const forslag = ref<Kunde[]>([]);

// An app asks the server here; the demo filters a short list.
function sok (event: AutoCompleteCompleteEvent) {
    const q = event.query.trim().toLowerCase();
    forslag.value = KUNDER.filter(k => k.navn.toLowerCase().includes(q));
}
</script>

<template>
  <div class="flex max-w-sm flex-col gap-2">
    <label
      class="text-sm font-semibold text-text"
      for="demo-kunde"
    >Kunde</label>
    <AutoComplete
      v-model="kunde"
      :delay="300"
      fluid
      input-id="demo-kunde"
      option-label="navn"
      placeholder="Skriv navnet på kunden"
      :suggestions="forslag"
      @complete="sok"
    >
      <template #option="{ option }">
        <div class="flex flex-col">
          <span class="text-text">{{ option.navn }}</span>
          <span class="text-meta text-text-3">{{ option.sted }}</span>
        </div>
      </template>
    </AutoComplete>
  </div>
</template>
