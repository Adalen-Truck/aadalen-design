<script setup lang="ts">
import { h } from "vue";

import { createDataTableColumnHelper, type DataTableColumnDef, DataTable, DetailStatusBadge, type DetailStatusTone } from "@aadalen/ui";

type Order = {
    id: number
    day: string
    time: string
    machine: string
    customer: string
    technician: string
    status: { label: string; tone: DetailStatusTone }
};

// Already sorted by day: a group header is drawn wherever the label changes.
const orders: Order[] = [
    { id: 40213, day: "Mandag 7. desember", time: "07:30", machine: "Linde H25 · H2X391F01234", customer: "Bygg & Anlegg AS", technician: "Ole Hansen", status: { label: "Pågår", tone: "info" } },
    { id: 40217, day: "Mandag 7. desember", time: "10:00", machine: "Genie GS-1932 · GS3013A-118204", customer: "Trøndelag Elektro AS", technician: "Kari Lund", status: { label: "Venter på deler", tone: "warn" } },
    { id: 40220, day: "Mandag 7. desember", time: "13:15", machine: "Linde E20 · E1X386W05521", customer: "Coop Midt-Norge", technician: "Ole Hansen", status: { label: "Planlagt", tone: "info" } },
    { id: 40188, day: "Fredag 4. desember", time: "08:00", machine: "JLG 450AJ · 0300241876", customer: "Fosen Betong AS", technician: "Per Moen", status: { label: "Fullført", tone: "ok" } },
    { id: 40191, day: "Fredag 4. desember", time: "12:30", machine: "Linde R16 · R1X115K00982", customer: "Ådalen Utleie AS", technician: "Kari Lund", status: { label: "Forfalt", tone: "danger" } }
];

const helper = createDataTableColumnHelper<Order>();

const columns = [
    helper.accessor("id", {
        header: "Ordre",
        cell: info => h("span", { class: "font-mono font-semibold whitespace-nowrap text-text" }, String(info.getValue()))
    }),
    helper.accessor("time", {
        header: "Tid",
        cell: info => h("span", { class: "tabular-nums whitespace-nowrap text-text-2" }, info.getValue())
    }),
    helper.accessor("machine", { header: "Maskin" }),
    helper.accessor("customer", { header: "Kunde" }),
    helper.accessor("technician", { header: "Tekniker" }),
    helper.accessor("status", {
        header: "Status",
        cell: info => h(DetailStatusBadge, { ...info.getValue(), mark: "dot", size: "sm" })
    })
] as DataTableColumnDef<Order>[];
</script>

<template>
  <DataTable
    :columns="columns"
    hide-search
    :row-group-label="(o: Order) => o.day"
    :row-key="(o: Order) => o.id"
    :rows="orders"
  />
</template>
