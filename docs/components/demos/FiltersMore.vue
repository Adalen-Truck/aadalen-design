<script setup lang="ts">
import { computed, ref } from "vue";

import {
    DataTable, DetailStatusBadge, FilterRange, HighlightText, ListRowCard, ListRowFigure,
    type DataTableActiveFilter, type DataTableFilter, type DetailStatusTone
} from "@aadalen/ui";

type Machine = { id: string; number: string; model: string; place: string; year: number; hours: number; status: "ledig" | "utleid" };

const STATUS: Record<Machine["status"], { label: string; tone: DetailStatusTone }> = {
    ledig: { label: "Ledig", tone: "ok" },
    utleid: { label: "Utleid", tone: "info" }
};

const machines: Machine[] = [
    { id: "2041", number: "UT-2041", model: "Linde H25T", place: "Trondheim", year: 2019, hours: 6850, status: "utleid" },
    { id: "2093", number: "UT-2093", model: "Linde E20", place: "Trondheim", year: 2020, hours: 2140, status: "ledig" },
    { id: "1975", number: "UT-1975", model: "Linde R16", place: "Trondheim", year: 2016, hours: 9210, status: "ledig" },
    { id: "2060", number: "UT-2060", model: "Still RX20-16", place: "Steinkjer", year: 2020, hours: 4105, status: "utleid" },
    { id: "2138", number: "UT-2138", model: "Toyota Traigo 48", place: "Orkanger", year: 2023, hours: 640, status: "ledig" }
];

// Primary: declarative, drawn by DataTable as a Select (a pill on a phone).
const filters: DataTableFilter[] = [{
    key: "status",
    label: "Status",
    options: [
        { label: "Ledig", value: "ledig", count: machines.filter(m => m.status === "ledig").length },
        { label: "Utleid", value: "utleid", count: machines.filter(m => m.status === "utleid").length }
    ]
}];
const filterValues = ref<Record<string, string | string[]>>({ status: "" });

// Secondary: the page's own, behind "Flere filtre".
const yearFrom = ref("2019");
const yearTo = ref("");
const hoursFrom = ref("");
const hoursTo = ref("");

const yearError = computed(() => (yearFrom.value && yearTo.value && Number(yearFrom.value) > Number(yearTo.value)
    ? "«Fra» kan ikke være høyere enn «til»."
    : undefined));

const rangeLabel = (from: string, to: string, format = (value: string) => value) =>
    (from && to ? `${format(from)}–${format(to)}` : from ? `fra ${format(from)}` : `til ${format(to)}`);
const hoursText = (value: string) => Number(value).toLocaleString("nb-NO");

// Each range in force, as a chip under the row; `secondary` counts it into "Flere filtre (n)".
const activeFilters = computed<DataTableActiveFilter[]>(() => [
    ...((yearFrom.value || yearTo.value) && !yearError.value
        ? [{ key: "year", label: `Årsmodell: ${rangeLabel(yearFrom.value, yearTo.value)}`, secondary: true }]
        : []),
    ...(hoursFrom.value || hoursTo.value
        ? [{ key: "hours", label: `Timer: ${rangeLabel(hoursFrom.value, hoursTo.value, hoursText)}`, secondary: true }]
        : [])
]);

const inRange = (value: number, from: string, to: string) =>
    (!from || value >= Number(from)) && (!to || value <= Number(to));

const rows = computed(() => machines.filter(m =>
    (!filterValues.value.status || m.status === filterValues.value.status)
    && (yearError.value || inRange(m.year, yearFrom.value, yearTo.value))
    && inRange(m.hours, hoursFrom.value, hoursTo.value)));

function clearRange (key: string): void {
    if (key === "year") [yearFrom.value, yearTo.value] = ["", ""];
    if (key === "hours") [hoursFrom.value, hoursTo.value] = ["", ""];
}

function clearRanges (): void {
    clearRange("year");
    clearRange("hours");
}
</script>

<template>
  <DataTable
    v-model:filter-values="filterValues"
    :active-filters="activeFilters"
    card-only
    :columns="[]"
    :count-label="rows.length === 1 ? '1 maskin' : `${rows.length} maskiner`"
    empty-message="Ingen maskiner ennå"
    :filters="filters"
    more-filters-label="Flere filtre"
    no-results-message="Ingen maskiner passer filtrene"
    :row-key="m => m.id"
    :rows="rows"
    :search-keys="['number', 'model', 'place']"
    search-label="Søk i maskiner"
    search-placeholder="Søk i maskiner"
    @remove-filter="clearRange"
    @reset-filters="clearRanges"
  >
    <template #more-filters>
      <FilterRange
        v-model:from="yearFrom"
        v-model:to="yearTo"
        :error="yearError"
        from-label="Fra"
        label="Årsmodell"
        to-label="Til"
      />
      <FilterRange
        v-model:from="hoursFrom"
        v-model:to="hoursTo"
        from-label="Fra"
        label="Timer"
        to-label="Til"
      />
    </template>
    <template #card="{ row, query }">
      <ListRowCard
        :meta="`${row.year} · ${row.place}`"
        :to="`/utleie/maskiner/${row.id}`"
      >
        <template #eyebrow>
          <HighlightText
            :query="query"
            :text="row.number"
          />
        </template>
        <template #title>
          <HighlightText
            :query="query"
            :text="row.model"
          />
        </template>
        <template #figures>
          <ListRowFigure
            label="Årsmodell"
            :value="row.year"
            width="xs"
          />
          <ListRowFigure
            label="Timer"
            :value="row.hours.toLocaleString('nb-NO')"
            width="sm"
          />
        </template>
        <template #status>
          <DetailStatusBadge
            :label="STATUS[row.status].label"
            :tone="STATUS[row.status].tone"
          />
        </template>
      </ListRowCard>
    </template>
  </DataTable>
</template>
