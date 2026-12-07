<script setup lang="ts">
import IconField from "openvue/iconfield";
import InputIcon from "openvue/inputicon";
import InputText from "openvue/inputtext";
import { computed, ref } from "vue";

import {
    EmptyState, HighlightText, ListRowCard, ListRowGroup, ListRowItem, ListRowThumb, matchesSearch, searchWords
} from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
import scissorLift from "./ListsScissorLift.svg";

const machines = [
    { id: "2041", number: "UT-2041", serial: "H2X391F01234", model: "Linde H25T", place: "Trondheim", customer: "Bygg & Anlegg AS", photo: forklift },
    { id: "2093", number: "UT-2093", serial: "E1X386W05521", model: "Linde E20", place: "Trondheim", customer: "Coop Midt-Norge", photo: forklift },
    { id: "2107", number: "UT-2107", serial: "GS3013A-118204", model: "Genie GS-1932", place: "Orkanger", customer: "Trøndelag Elektro AS", photo: scissorLift },
    { id: "2115", number: "UT-2115", serial: "GS3015D-120566", model: "Genie GS-2632", place: "Steinkjer", customer: "Steinkjer Bygg AS", photo: scissorLift }
];

const query = ref("genie gs30");

const shown = computed(() => machines.filter(m =>
    matchesSearch([m.number, m.serial, m.model, m.place, m.customer], query.value)));

/** The serial joins the eyebrow only while the search matched it: it explains why the row is here. */
const serialMatches = (serial: string) => searchWords(query.value).some(word => serial.toLowerCase().includes(word));
</script>

<template>
  <div class="grid gap-3">
    <IconField class="max-w-[28rem]">
      <InputIcon class="pi pi-search" />
      <InputText
        v-model="query"
        aria-label="Søk i maskiner"
        class="w-full"
        placeholder="Søk på modell, serienummer, kunde …"
      />
    </IconField>
    <ListRowGroup
      v-if="shown.length > 0"
      label="Maskiner"
    >
      <ListRowItem
        v-for="m in shown"
        :key="m.id"
      >
        <ListRowCard :to="`/utleie/maskiner/${m.id}`">
          <template #lead>
            <ListRowThumb :src="m.photo" />
          </template>
          <template #eyebrow>
            <HighlightText
              :query="query"
              :text="m.number"
            />
            <template v-if="serialMatches(m.serial)">
              · S/N <HighlightText
                :query="query"
                :text="m.serial"
              />
            </template>
          </template>
          <template #title>
            <HighlightText
              :query="query"
              :text="m.model"
            />
          </template>
          <template #meta>
            <HighlightText
              :query="query"
              :text="`${m.customer} · ${m.place}`"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
    <EmptyState
      v-else
      action-label="Tøm søket"
      :title="`Ingen maskiner passer «${query}»`"
      variant="quiet"
      @action="query = ''"
    />
  </div>
</template>
