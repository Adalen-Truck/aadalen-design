<script setup lang="ts">
import { h } from "vue";

import {
    createDataTableColumnHelper, type DataTableColumnDef, DataTable, DetailStatusBadge, ListRowCard, ListRowFigure, ListRowIcon,
    notifyInfo, type DetailStatusTone
} from "@aadalen/ui";

type Machine = {
    id: string
    model: string
    category: string
    serial: string
    meta: string
    hours: number
    monthly: string
    status: { label: string; tone: DetailStatusTone }
};

const machines: Machine[] = [
    { id: "1", model: "Linde H25", category: "Truck", serial: "H2X391F01234", meta: "2019 · Trondheim · Bygg & Anlegg AS", hours: 6850, monthly: "14 900 kr", status: { label: "Utleid", tone: "info" } },
    { id: "2", model: "Genie GS-1932", category: "Lift", serial: "GS3013A-118204", meta: "2022 · Orkanger · Trøndelag Elektro AS", hours: 412, monthly: "6 400 kr", status: { label: "Utleid", tone: "info" } },
    { id: "3", model: "JLG 450AJ", category: "Lift", serial: "0300241876", meta: "2017 · Steinkjer", hours: 3378, monthly: "18 200 kr", status: { label: "Service forfalt", tone: "danger" } }
];

const helper = createDataTableColumnHelper<Machine>();
const columns = [
    helper.accessor("model", { header: "Maskin" }),
    helper.accessor("serial", {
        header: "Serienr.",
        cell: info => h("span", { class: "font-mono text-[13px] text-text-2" }, info.getValue())
    }),
    helper.accessor("hours", {
        header: "Timer",
        cell: info => h("span", { class: "tabular-nums" }, info.getValue().toLocaleString("nb-NO"))
    }),
    helper.accessor("status", {
        header: "Status",
        cell: info => h(DetailStatusBadge, { ...info.getValue(), size: "sm" })
    })
] as DataTableColumnDef<Machine>[];

const open = (m: Machine) => notifyInfo(`Åpner ${m.model}`);
</script>

<template>
  <DataTable
    :columns="columns"
    default-view="card"
    :on-row-click="open"
    :rows="machines"
    search-placeholder="Søk i maskiner"
  >
    <template #card="{ row }">
      <ListRowCard
        :chip="row.category"
        :meta="row.meta"
        :reference="row.serial"
        :title="row.model"
        @click="open(row)"
      >
        <template #lead>
          <ListRowIcon icon="pi pi-truck" />
        </template>
        <template #figures>
          <ListRowFigure
            label="Timer"
            :value="row.hours.toLocaleString('nb-NO')"
            width="sm"
          />
          <ListRowFigure
            emphasis="strong"
            label="Leie/mnd"
            :value="row.monthly"
          />
        </template>
        <template #status>
          <DetailStatusBadge v-bind="row.status" />
        </template>
      </ListRowCard>
    </template>
  </DataTable>
</template>
