<script setup lang="ts">
import Button from "openvue/button";
import { computed, ref } from "vue";

import {
    DetailStatusBadge,
    EmptyState,
    FilterChips,
    ListRowCard,
    ListRowFigure,
    ListRowGroup,
    ListRowIcon,
    ListRowItem,
    matchesSearch,
    PageLayout
} from "@aadalen/ui";

type Status = "alle" | "utleid" | "ledig" | "service";

const machines = [
    { id: "0412", model: "Linde H25", kind: "Motvektstruck", place: "Bygg & Anlegg AS, Lillestrøm", hours: "4 210 t", status: "utleid" },
    { id: "0388", model: "Genie GS-1932", kind: "Saksløfter", place: "Veidekke Logistikk, Vestby", hours: "1 044 t", status: "utleid" },
    { id: "0517", model: "Toyota Traigo 48", kind: "Motvektstruck", place: "Ådalen Oslo", hours: "812 t", status: "ledig" },
    { id: "0290", model: "Jungheinrich ETV 216", kind: "Skyvemaststruck", place: "Verkstedet, Ådalen Oslo", hours: "9 655 t", status: "service" }
] as const;

const badge = {
    utleid: { tone: "info", label: "Utleid" },
    ledig: { tone: "ok", label: "Ledig" },
    service: { tone: "warn", label: "På service" }
} as const;

const search = ref("");
const status = ref<Status>("alle");

const shown = computed(() => machines.filter(machine =>
    (status.value === "alle" || machine.status === status.value) &&
    matchesSearch([machine.id, machine.model, machine.kind, machine.place], search.value)));

const chips = computed(() => [
    { label: "Alle", value: "alle" as const, count: machines.length },
    ...(["utleid", "ledig", "service"] as const).map(value => ({
        label: badge[value].label,
        value,
        count: machines.filter(machine => machine.status === value).length
    }))
]);
</script>

<template>
  <PageLayout
    v-model:search="search"
    search-placeholder="Søk på modell, nummer eller kunde"
    subtitle="Hele utleieparken, med hvor hver maskin står nå."
    title="Maskiner"
  >
    <template #actions>
      <Button
        label="Eksporter"
        severity="secondary"
        variant="outlined"
      />
      <Button
        icon="pi pi-plus"
        label="Ny maskin"
      />
    </template>

    <template #filters>
      <FilterChips
        v-model="status"
        :options="chips"
      />
    </template>

    <ListRowGroup
      v-if="shown.length"
      label="Maskiner"
    >
      <ListRowItem
        v-for="machine in shown"
        :key="machine.id"
      >
        <ListRowCard
          :meta="`${machine.kind} · ${machine.place}`"
          :reference="machine.id"
          :title="machine.model"
          :to="`/demo/maskiner/${machine.id}`"
        >
          <template #lead>
            <ListRowIcon
              icon="pi pi-truck"
              tone="neutral"
            />
          </template>
          <template #figures>
            <ListRowFigure
              label="Timer"
              :value="machine.hours"
            />
          </template>
          <template #status>
            <DetailStatusBadge
              :label="badge[machine.status].label"
              :tone="badge[machine.status].tone"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
    <EmptyState
      v-else
      action-label="Fjern søket"
      :title="`Ingen maskiner passer «${search}»`"
      variant="quiet"
      @action="search = ''; status = 'alle'"
    />
  </PageLayout>
</template>
