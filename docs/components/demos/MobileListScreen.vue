<script setup lang="ts">
import Button from "openvue/button";
import { computed, ref } from "vue";

import {
    DetailStatusBadge,
    EmptyState,
    FilterChips,
    ListRowCard,
    ListRowGroup,
    ListRowItem,
    matchesSearch,
    MobileListHeader
} from "@aadalen/ui";

type Filter = "alle" | "aktiv" | "signering";

const agreements = [
    { ref: "LA-2209", customer: "Bygg & Anlegg AS", machine: "Linde H25 · 0412", until: "til 31.01.2027", state: "aktiv" },
    { ref: "LA-2214", customer: "Veidekke Logistikk", machine: "Genie GS-1932 · 0388", until: "til 15.03.2027", state: "aktiv" },
    { ref: "LA-2231", customer: "Nordre Follo kommune", machine: "Toyota Traigo 48 · 0517", until: "fra 06.01.2027", state: "signering" }
] as const;

const search = ref("");
const filter = ref<Filter>("alle");

const shown = computed(() => agreements.filter(row =>
    (filter.value === "alle" || row.state === filter.value) &&
    matchesSearch([row.ref, row.customer, row.machine], search.value)));

const chips = [
    { label: "Alle", value: "alle" as const, count: agreements.length },
    { label: "Aktive", value: "aktiv" as const, count: 2 },
    { label: "Til signering", value: "signering" as const, count: 1, attention: true }
];
</script>

<template>
  <div class="h-[520px] overflow-y-auto bg-canvas">
    <MobileListHeader
      v-model:search="search"
      search-label="Søk i leieavtaler"
      search-placeholder="Kunde, maskin eller nummer"
      searchable
      title="Leieavtaler"
    >
      <template #actions>
        <Button
          aria-label="Ny leieavtale"
          icon="pi pi-plus"
          rounded
        />
      </template>
      <template #chips>
        <FilterChips
          v-model="filter"
          :options="chips"
        />
      </template>
    </MobileListHeader>

    <div class="px-4 py-4">
      <ListRowGroup
        v-if="shown.length"
        label="Leieavtaler"
      >
        <ListRowItem
          v-for="row in shown"
          :key="row.ref"
        >
          <ListRowCard
            :meta="`${row.machine} · ${row.until}`"
            :reference="row.ref"
            :title="row.customer"
          >
            <template #status>
              <DetailStatusBadge
                :label="row.state === 'aktiv' ? 'Aktiv' : 'Til signering'"
                :tone="row.state === 'aktiv' ? 'ok' : 'warn'"
              />
            </template>
          </ListRowCard>
        </ListRowItem>
      </ListRowGroup>
      <EmptyState
        v-else
        action-label="Fjern søket"
        :title="`Ingen avtaler passer «${search}»`"
        variant="quiet"
        @action="search = ''; filter = 'alle'"
      />
    </div>
  </div>
</template>
