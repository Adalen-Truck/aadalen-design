<script setup lang="ts">
import { computed, h, ref } from "vue";
import SelectButton from "openvue/selectbutton";

import { createDataTableColumnHelper, type DataTableColumnDef, DataTable } from "@aadalen/ui";

type Agreement = { id: string; number: string; machine: string; period: string; price: string };

const agreements: Agreement[] = [
    { id: "a", number: "LA-2026-0412", machine: "Linde H25", period: "1. nov – 31. jan", price: "14 900 kr/mnd" },
    { id: "b", number: "LA-2026-0397", machine: "Genie GS-1932", period: "15. okt – 15. des", price: "6 400 kr/mnd" },
    { id: "c", number: "LA-2026-0355", machine: "Manitou MT 1440", period: "1. sep – 28. feb", price: "21 500 kr/mnd" }
];

const helper = createDataTableColumnHelper<Agreement>();
const columns = [
    helper.accessor("number", {
        header: "Avtale",
        cell: info => h("span", { class: "font-mono font-semibold text-text" }, info.getValue())
    }),
    helper.accessor("machine", { header: "Maskin" }),
    helper.accessor("period", { header: "Periode" }),
    helper.accessor("price", {
        header: "Leie",
        cell: info => h("span", { class: "tabular-nums whitespace-nowrap" }, info.getValue())
    })
] as DataTableColumnDef<Agreement>[];

const STATES = ["Rader", "Laster", "Feil", "Ingen tilgang", "Tom", "Ingen treff"] as const;
const state = ref<(typeof STATES)[number]>("Laster");

const search = ref("");
// Loading, failed or empty: no rows yet (the skeleton shows only while there are none).
const rows = computed(() => (["Rader", "Ingen treff"].includes(state.value) ? agreements : []));
// What the query layer would hand over: the thrown error carries the HTTP status.
const error = computed(() => (state.value === "Ingen tilgang" ? { status: 403 } : null));

function pick (next: (typeof STATES)[number]): void {
    state.value = next;
    search.value = next === "Ingen treff" ? "Toyota" : "";
}
</script>

<template>
  <div class="grid gap-4">
    <SelectButton
      :allow-empty="false"
      aria-label="Tilstand"
      :model-value="state"
      :options="[...STATES]"
      size="small"
      @update:model-value="pick"
    />
    <DataTable
      v-model:search="search"
      :columns="columns"
      empty-description="Leieavtaler du inngår med Ådalen kommer her, med periode og pris."
      empty-icon="pi pi-file-edit"
      empty-message="Ingen leieavtaler ennå"
      :error="error"
      error-message="Vi fikk ikke hentet leieavtalene"
      forbidden-message="Du har ikke tilgang til firmaets leieavtaler"
      :is-error="state === 'Feil' || state === 'Ingen tilgang'"
      :is-loading="state === 'Laster'"
      no-results-message="Ingen avtaler passer søket"
      retry-label="Prøv igjen"
      :rows="rows"
      search-placeholder="Søk avtale eller maskin"
      @retry="state = 'Rader'"
    />
  </div>
</template>
