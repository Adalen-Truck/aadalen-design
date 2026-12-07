<script setup lang="ts">
import Select from "openvue/select";
import { computed, ref } from "vue";

import {
    ActiveFilterChips, DetailStatusBadge, EmptyState, FilterChips, HighlightText, ListRowCard, ListRowFigure,
    ListRowGroup, ListRowItem, ListToolbar, matchesSearch, type DetailStatusTone
} from "@aadalen/ui";

type Status = "ledig" | "utleid" | "service" | "ute";

const STATUS: Record<Status, { label: string; tone: DetailStatusTone }> = {
    ledig: { label: "Ledig", tone: "ok" },
    utleid: { label: "Utleid", tone: "info" },
    service: { label: "Service forfalt", tone: "warn" },
    ute: { label: "Ute av drift", tone: "danger" }
};

type Machine = { id: string; number: string; model: string; type: string; place: string; year: number; hours: number; status: Status };

const machines: Machine[] = [
    { id: "2041", number: "UT-2041", model: "Linde H25T", type: "Motvektstruck", place: "Trondheim", year: 2019, hours: 6850, status: "utleid" },
    { id: "2093", number: "UT-2093", model: "Linde E20", type: "Motvektstruck", place: "Trondheim", year: 2020, hours: 2140, status: "ledig" },
    { id: "2107", number: "UT-2107", model: "Genie GS-1932", type: "Sakselift", place: "Orkanger", year: 2021, hours: 412, status: "utleid" },
    { id: "2115", number: "UT-2115", model: "Genie GS-2632", type: "Sakselift", place: "Steinkjer", year: 2022, hours: 288, status: "ledig" },
    { id: "1988", number: "UT-1988", model: "JLG 450AJ", type: "Bomlift", place: "Steinkjer", year: 2017, hours: 3378, status: "service" },
    { id: "2112", number: "UT-2112", model: "Manitou MT 1440", type: "Teleskoptruck", place: "Orkanger", year: 2022, hours: 1587, status: "utleid" },
    { id: "1975", number: "UT-1975", model: "Linde R16", type: "Skyvemasttruck", place: "Trondheim", year: 2016, hours: 9210, status: "ute" },
    { id: "2060", number: "UT-2060", model: "Still RX20-16", type: "Motvektstruck", place: "Trondheim", year: 2020, hours: 4105, status: "utleid" },
    { id: "2088", number: "UT-2088", model: "Linde T20", type: "Palletruck", place: "Steinkjer", year: 2021, hours: 760, status: "ledig" }
];

const status = ref<"alle" | Status>("alle");
const place = ref("Trondheim");
const search = ref("");

// Counts over the whole fleet, so they hold still while the reader types.
const statusOptions = computed(() => [
    { label: "Alle", value: "alle" as const, count: machines.length },
    ...(Object.keys(STATUS) as Status[]).map(value => ({
        label: STATUS[value].label,
        value,
        count: machines.filter(m => m.status === value).length,
        attention: value === "service"
    }))
]);
const places = ["Trondheim", "Orkanger", "Steinkjer"];

const shown = computed(() => machines.filter(m =>
    (status.value === "alle" || m.status === status.value)
    && (!place.value || m.place === place.value)
    && matchesSearch([m.number, m.model, m.type, m.place], search.value)));

// The status is lit in the row already, so only the Select gets a chip of its own.
const chips = computed(() => (place.value ? [{ key: "place", label: `Lokasjon: ${place.value}` }] : []));
const isFiltered = computed(() => status.value !== "alle" || chips.value.length > 0);

function removeChip (chip: { key: string }): void {
    if (chip.key === "place") place.value = "";
}

/** "Nullstill filtre" clears every filter; the search is not a filter and stays. */
function resetFilters (): void {
    status.value = "alle";
    place.value = "";
}
</script>

<template>
  <div class="grid gap-4">
    <ListToolbar
      v-model:search="search"
      :count="shown.length === 1 ? '1 maskin' : `${shown.length} maskiner`"
      search-label="Søk i maskiner"
      search-placeholder="Søk på nummer, modell, sted …"
    >
      <FilterChips
        v-model="status"
        :options="statusOptions"
      />
      <Select
        aria-label="Lokasjon"
        class="w-44"
        :model-value="place"
        :options="places"
        placeholder="Lokasjon"
        show-clear
        @update:model-value="place = $event ?? ''"
      />
    </ListToolbar>

    <ActiveFilterChips
      :chips="chips"
      reset-label="Nullstill filtre"
      @remove="removeChip"
      @reset="resetFilters"
    />

    <ListRowGroup
      v-if="shown.length > 0"
      label="Maskiner"
    >
      <ListRowItem
        v-for="m in shown"
        :key="m.id"
      >
        <ListRowCard
          :chip="m.type"
          :meta="`${m.year} · ${m.hours.toLocaleString('nb-NO')} timer · ${m.place}`"
          :to="`/utleie/maskiner/${m.id}`"
        >
          <template #eyebrow>
            <HighlightText
              :query="search"
              :text="m.number"
            />
          </template>
          <template #title>
            <HighlightText
              :query="search"
              :text="m.model"
            />
          </template>
          <template #figures>
            <ListRowFigure
              label="Timer"
              repeats-meta
              :value="m.hours.toLocaleString('nb-NO')"
              width="sm"
            />
          </template>
          <template #status>
            <DetailStatusBadge
              :label="STATUS[m.status].label"
              :tone="STATUS[m.status].tone"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
    <EmptyState
      v-else
      :action-label="isFiltered ? 'Nullstill filtre' : 'Tøm søket'"
      :title="isFiltered ? 'Ingen maskiner passer filtrene' : `Ingen maskiner passer «${search}»`"
      variant="quiet"
      @action="isFiltered ? resetFilters() : search = ''"
    />
  </div>
</template>
