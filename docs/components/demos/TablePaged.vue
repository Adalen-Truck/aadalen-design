<script setup lang="ts">
import { computed, h, ref, watch } from "vue";

import { createDataTableColumnHelper, type DataTableColumnDef, DataTable } from "@aadalen/ui";

type Invoice = { id: string; number: string; customer: string; date: string; amount: number };

const CUSTOMERS = ["Bygg & Anlegg AS", "Trøndelag Elektro AS", "Fosen Betong AS", "Coop Midt-Norge", "Orkla Logistikk AS"];

// Stands in for the server: 34 invoices, of which the page is given one page.
const all: Invoice[] = Array.from({ length: 34 }, (_, i) => ({
    id: String(i),
    number: String(118_420 - i),
    customer: CUSTOMERS[i % CUSTOMERS.length]!,
    date: `${String(28 - (i % 27)).padStart(2, "0")}.11.2026`,
    amount: 4_850 + ((i * 37_811) % 61_000)
}));

const PAGE_SIZE = 8;
const page = ref(1);
const search = ref("");

// The server searches the whole set, then pages it.
const matching = computed(() => all.filter(inv =>
    `${inv.number} ${inv.customer}`.toLowerCase().includes(search.value.trim().toLowerCase())));
const totalPages = computed(() => Math.max(1, Math.ceil(matching.value.length / PAGE_SIZE)));
const rows = computed(() => matching.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE));
watch(search, () => { page.value = 1; });

const nok = new Intl.NumberFormat("nb-NO", { style: "currency", currency: "NOK", maximumFractionDigits: 0 });

const helper = createDataTableColumnHelper<Invoice>();
const columns = [
    helper.accessor("number", {
        header: "Faktura",
        cell: info => h("span", { class: "font-mono font-semibold text-text" }, info.getValue())
    }),
    helper.accessor("date", {
        header: "Dato",
        cell: info => h("span", { class: "tabular-nums whitespace-nowrap text-text-2" }, info.getValue())
    }),
    helper.accessor("customer", { header: "Kunde" }),
    helper.accessor("amount", {
        header: "Beløp eks. mva",
        cell: info => h("span", { class: "tabular-nums whitespace-nowrap" }, nok.format(info.getValue()))
    })
] as DataTableColumnDef<Invoice>[];
</script>

<template>
  <DataTable
    v-model:page="page"
    v-model:search="search"
    :columns="columns"
    :page-label="`Side ${page} av ${totalPages} (${matching.length} fakturaer)`"
    :rows="rows"
    search-placeholder="Søk fakturanr. eller kunde"
    server-search
    :total="matching.length"
    :total-pages="totalPages"
  />
</template>
