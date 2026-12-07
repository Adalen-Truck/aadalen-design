<script setup lang="ts">
import { computed, ref } from "vue";
import Button from "openvue/button";

import {
    DataTable, DetailStatusBadge, ListRowCard, ListRowFigure, ListRowIcon, notifySuccess,
    SelectionActionBar, type DetailStatusTone
} from "@aadalen/ui";

type Machine = {
    id: string
    model: string
    serial: string
    meta: string
    due: string
    status: { label: string; tone: DetailStatusTone }
};

const machines: Machine[] = [
    { id: "1", model: "Linde H25", serial: "H2X391F01234", meta: "Trondheim · 6 850 timer", due: "12. des", status: { label: "Service snart", tone: "warn" } },
    { id: "2", model: "Linde E20", serial: "E1X386W05521", meta: "Trondheim · 2 140 timer", due: "3. jan", status: { label: "I orden", tone: "ok" } },
    { id: "3", model: "JLG 450AJ", serial: "0300241876", meta: "Steinkjer · 3 378 timer", due: "28. nov", status: { label: "Service forfalt", tone: "danger" } },
    { id: "4", model: "Linde T20", serial: "T2X131P04410", meta: "Steinkjer · 760 timer", due: "19. des", status: { label: "Service snart", tone: "warn" } }
];

const selecting = ref(true);
const selected = ref(new Set<string>(["1", "3"]));
const count = computed(() => selected.value.size);

function toggle (id: string): void {
    const next = new Set(selected.value);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    selected.value = next;
}

function stop (): void {
    selecting.value = false;
    selected.value = new Set();
}

function order (): void {
    notifySuccess(`Service bestilt for ${count.value} maskiner`);
    stop();
}
</script>

<template>
  <!-- [--app-rail:0px]: in an app the bar clears the sidebar; in this frame there is none. -->
  <div
    class="min-h-[420px] [--app-rail:0px]"
    :class="selecting ? 'pb-24 mobile:pb-32' : ''"
  >
    <div class="mb-3 flex items-center justify-between gap-3">
      <span class="text-sm text-text-2">{{ machines.length }} maskiner med service innen 30 dager</span>
      <Button
        :icon="selecting ? 'pi pi-times' : 'pi pi-check-square'"
        :label="selecting ? 'Avbryt' : 'Velg maskiner'"
        severity="secondary"
        size="small"
        variant="outlined"
        @click="selecting ? stop() : (selecting = true)"
      />
    </div>
    <DataTable
      card-only
      :columns="[]"
      hide-search
      :rows="machines"
    >
      <template #card="{ row }">
        <ListRowCard
          :meta="row.meta"
          :reference="row.serial"
          :selected="selected.has(row.id)"
          :selecting="selecting"
          :title="row.model"
          @toggle="toggle(row.id)"
        >
          <template #lead>
            <ListRowIcon icon="pi pi-truck" />
          </template>
          <template #figures>
            <ListRowFigure
              label="Neste service"
              :value="row.due"
            />
          </template>
          <template #status>
            <DetailStatusBadge v-bind="row.status" />
          </template>
        </ListRowCard>
      </template>
    </DataTable>

    <SelectionActionBar :visible="selecting">
      <template #info>
        <span class="text-sm font-semibold text-text">{{ count }} valgt</span>
        <Button
          v-if="count > 0"
          label="Fjern valg"
          size="small"
          variant="text"
          @click="selected = new Set()"
        />
      </template>
      <Button
        :disabled="count === 0"
        icon="pi pi-wrench"
        :label="`Bestill service (${count})`"
        @click="order"
      />
    </SelectionActionBar>
  </div>
</template>
