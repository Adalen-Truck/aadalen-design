<script setup lang="ts">
import { h } from "vue";

import { createDataTableColumnHelper, DataTable, DetailStatusBadge, ListRecordView } from "@aadalen/ui";

import { machines, type DemoMachine } from "./record-drawer-machines";

// The list route's page: its template inside ListRecordView. A row leads to the
// record's route, the list's child; ListRecordView opens it over the list.
const helper = createDataTableColumnHelper<DemoMachine>();
const columns = [
    helper.accessor("model", { header: "Maskin" }),
    helper.accessor("location", { header: "Lokasjon" }),
    helper.display({
        id: "status",
        header: "Status",
        cell: ({ row }) => h(DetailStatusBadge, { label: row.original.status.label, tone: row.original.status.tone, size: "sm" })
    })
];
</script>

<template>
  <ListRecordView
    v-slot="{ recordId }"
    list-route="maskiner"
    :order="machines.map(machine => machine.id)"
  >
    <DataTable
      :active-row-key="recordId"
      :columns="columns"
      hide-search
      :row-label="machine => machine.model"
      :row-to="machine => ({ name: 'maskin', params: { id: machine.id } })"
      :rows="machines"
    />
  </ListRecordView>
</template>
