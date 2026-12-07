<script setup lang="ts">
import { computed, h, ref } from "vue";

import {
    createDataTableColumnHelper, type DataTableColumnDef, DataTable, DetailStatusBadge, notifyInfo,
    type DataTableFilter, type DetailStatusTone
} from "@aadalen/ui";

type Status = "ledig" | "utleid" | "service" | "ute";

type Machine = {
    id: string
    model: string
    category: string
    serial: string
    location: string
    hours: number
    customer: string | null
    status: Status
};

const STATUS: Record<Status, { label: string; tone: DetailStatusTone }> = {
    ledig: { label: "Ledig", tone: "ok" },
    utleid: { label: "Utleid", tone: "info" },
    service: { label: "På service", tone: "warn" },
    ute: { label: "Ute av drift", tone: "danger" }
};

const machines: Machine[] = [
    { id: "1", model: "Linde H25", category: "Motvektstruck", serial: "H2X391F01234", location: "Trondheim", hours: 6850, customer: "Bygg & Anlegg AS", status: "utleid" },
    { id: "2", model: "Linde E20", category: "Elektrisk motvekt", serial: "E1X386W05521", location: "Trondheim", hours: 2140, customer: null, status: "ledig" },
    { id: "3", model: "Genie GS-1932", category: "Sakselift", serial: "GS3013A-118204", location: "Orkanger", hours: 412, customer: "Trøndelag Elektro AS", status: "utleid" },
    { id: "4", model: "JLG 450AJ", category: "Bomlift", serial: "0300241876", location: "Steinkjer", hours: 3378, customer: null, status: "service" },
    { id: "5", model: "Linde R16", category: "Skyvemasttruck", serial: "R1X115K00982", location: "Trondheim", hours: 9210, customer: null, status: "ute" },
    { id: "6", model: "Manitou MT 1440", category: "Teleskoptruck", serial: "MAN1440-77215", location: "Orkanger", hours: 1587, customer: "Fosen Betong AS", status: "utleid" },
    { id: "7", model: "Linde T20", category: "Palletruck", serial: "T2X131P04410", location: "Steinkjer", hours: 760, customer: null, status: "ledig" }
];

const helper = createDataTableColumnHelper<Machine>();

// Cells are render functions: an identifier mono, a figure tabular, the status a badge.
const columns = [
    helper.display({
        id: "machine",
        header: "Maskin",
        cell: ({ row }) => h("span", { class: "block" }, [
            h("span", { class: "block font-semibold text-text" }, row.original.model),
            h("span", { class: "block text-[13px] text-text-3" }, row.original.category)
        ])
    }),
    helper.accessor("serial", {
        header: "Serienr.",
        cell: info => h("span", { class: "font-mono text-[13px] whitespace-nowrap text-text-2" }, info.getValue())
    }),
    helper.accessor("location", { header: "Lokasjon" }),
    helper.accessor("hours", {
        header: "Timer",
        cell: info => h("span", { class: "tabular-nums whitespace-nowrap" }, info.getValue().toLocaleString("nb-NO"))
    }),
    helper.accessor("customer", {
        header: "Kunde",
        cell: info => info.getValue() ?? h("span", { class: "text-text-3" }, "—")
    }),
    helper.accessor("status", {
        header: "Status",
        cell: info => h(DetailStatusBadge, { tone: STATUS[info.getValue()].tone, label: STATUS[info.getValue()].label, size: "sm" })
    })
] as DataTableColumnDef<Machine>[];

const count = (key: keyof Machine, value: string) => machines.filter(m => m[key] === value).length;

const filters: DataTableFilter[] = [
    {
        key: "status",
        label: "Status",
        options: (Object.keys(STATUS) as Status[]).map(value => ({ value, label: STATUS[value].label, count: count("status", value) }))
    },
    {
        key: "location",
        label: "Lokasjon",
        options: ["Trondheim", "Orkanger", "Steinkjer"].map(value => ({ value, label: value, count: count("location", value) }))
    }
];

const filterValues = ref<Record<string, string | string[]>>({ status: "", location: "" });

// DataTable draws the filters; the page applies them.
const rows = computed(() => machines.filter(m =>
    (!filterValues.value.status || m.status === filterValues.value.status)
    && (!filterValues.value.location || m.location === filterValues.value.location)));
</script>

<template>
  <DataTable
    v-model:filter-values="filterValues"
    :columns="columns"
    :count-label="`${rows.length} maskiner`"
    :filters="filters"
    no-results-message="Ingen maskiner passer"
    :on-row-click="(m: Machine) => notifyInfo(`Åpner ${m.model} (${m.serial})`)"
    :rows="rows"
    :search-keys="['model', 'serial', 'customer', 'category']"
    search-label="Søk i maskiner"
    search-placeholder="Søk modell, serienr. eller kunde"
  />
</template>
