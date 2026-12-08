<script setup lang="ts">
import Button from "openvue/button";
import Column from "openvue/column";
import DataTable from "openvue/datatable";
import { ref } from "vue";

import { isSkeletonRow, SkeletonLine, SkeletonRegion, skeletonRows } from "@aadalen/ui";

type Machine = { id: string; number: string; model: string; place: string; hours: string };

const machines: Machine[] = [
    { id: "1", number: "UT-2041", model: "Linde H25T", place: "Trondheim", hours: "6 850" },
    { id: "2", number: "UT-2107", model: "Genie GS-1932", place: "Orkanger", hours: "412" },
    { id: "3", number: "UT-2093", model: "Linde E20", place: "Trondheim", hours: "2 140" },
    { id: "4", number: "UT-2150", model: "Manitou MT 1440", place: "Steinkjer", hours: "1 096" }
];

const columns = [
    { field: "number", header: "Nr." },
    { field: "model", header: "Modell" },
    { field: "place", header: "Sted" },
    { field: "hours", header: "Timer", end: true }
] as const;

// The first load: the table keeps its header and its columns, and every cell is a grey line.
const loading = ref(true);
const opened = ref<string>();
</script>

<template>
  <div class="grid gap-3">
    <div>
      <Button
        :label="loading ? 'Show the rows' : 'Load again'"
        severity="secondary"
        size="small"
        variant="outlined"
        @click="loading = !loading"
      />
    </div>
    <SkeletonRegion :busy="loading">
      <DataTable
        data-key="id"
        size="small"
        striped-rows
        :value="loading ? skeletonRows(4) : machines"
        @row-click="e => isSkeletonRow(e.data) || (opened = e.data.model)"
      >
        <Column
          v-for="c in columns"
          :key="c.field"
          :body-class="'end' in c ? 'text-right' : undefined"
          :field="c.field"
          :header="c.header"
        >
          <template #body="{ data }">
            <SkeletonLine
              v-if="isSkeletonRow(data)"
              :align="'end' in c ? 'end' : 'start'"
              :width="'end' in c ? '3rem' : '70%'"
            />
            <template v-else>
              {{ data[c.field] }}
            </template>
          </template>
        </Column>
      </DataTable>
    </SkeletonRegion>
    <p
      v-if="opened"
      class="text-sm text-text-3"
    >
      Åpnet {{ opened }}
    </p>
  </div>
</template>
