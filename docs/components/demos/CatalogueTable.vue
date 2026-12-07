<script setup lang="ts">
import { h } from "vue";

import { createDataTableColumnHelper, type DataTableColumnDef, DataTable, DetailStatusBadge, type DetailStatusTone } from "@aadalen/ui";

type Machine = { id: string; model: string; serial: string; location: string; status: { label: string; tone: DetailStatusTone } };

const machines: Machine[] = [
    { id: "1", model: "Linde H25", serial: "H2X391F01234", location: "Trondheim", status: { label: "Utleid", tone: "info" } },
    { id: "2", model: "Linde E20", serial: "E1X386W05521", location: "Trondheim", status: { label: "Ledig", tone: "ok" } },
    { id: "3", model: "JLG 450AJ", serial: "0300241876", location: "Steinkjer", status: { label: "På service", tone: "warn" } }
];

const helper = createDataTableColumnHelper<Machine>();
const columns = [
    helper.accessor("model", { header: "Maskin" }),
    helper.accessor("serial", {
        header: "Serienr.",
        cell: info => h("span", { class: "font-mono text-[13px] text-text-2" }, info.getValue())
    }),
    helper.accessor("location", { header: "Lokasjon" }),
    helper.accessor("status", {
        header: "Status",
        cell: info => h(DetailStatusBadge, { ...info.getValue(), size: "sm" })
    })
] as DataTableColumnDef<Machine>[];
</script>

<template>
  <DataTable
    :columns="columns"
    count-label="3 maskiner"
    :rows="machines"
    search-placeholder="Søk i maskiner"
  />
</template>
