<script setup lang="ts">
import Button from "openvue/button";

import { FilterChips, MobileListHeader } from "@aadalen/ui";

const chips = [
    { label: "Alle", value: "alle", count: 3 },
    { label: "Aktive", value: "aktiv", count: 2 },
    { label: "Til signering", value: "signering", count: 1, attention: true }
];
</script>

<template>
  <div class="mx-auto h-[230px] w-full max-w-[360px] overflow-hidden rounded-card border border-border bg-canvas">
    <MobileListHeader
      search-label="Søk i leieavtaler"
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
          model-value="alle"
          :options="chips"
        />
      </template>
    </MobileListHeader>
    <div class="flex flex-col gap-2 p-4">
      <div
        v-for="row in ['Bygg & Anlegg AS', 'Veidekke Logistikk']"
        :key="row"
        class="rounded-card border border-border bg-paper px-4 py-3 text-sm font-semibold text-text"
      >
        {{ row }}
      </div>
    </div>
  </div>
</template>
