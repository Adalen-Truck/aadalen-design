<script setup lang="ts">
import { computed, ref } from "vue";

import { DetailStatusBadge, ListPager, ListRowCard, ListRowDate, ListRowGroup, ListRowItem } from "@aadalen/ui";

const PAGE_SIZE = 4;
const customers = ["Bygg & Anlegg AS", "Fosen Betong AS", "Trøndelag Elektro AS", "Coop Midt-Norge", "Steinkjer Bygg AS"];
const jobs = ["Årlig kontroll", "Service 500 timer", "Bytte gaffelarmer", "Feilsøking el-anlegg", "Sakkyndig kontroll"];
const machines = ["Linde H25T", "Linde E20", "Genie GS-1932", "Still RX20-16", "Manitou MT 1440", "JLG 450AJ"];

// 18 finished service orders from the past weeks, newest first.
const orders = Array.from({ length: 18 }, (_, i) => ({
    id: String(31329 - i),
    number: `AO-${31329 - i}`,
    title: `${jobs[i % jobs.length]}, ${machines[i % machines.length]}`,
    customer: customers[i % customers.length],
    day: String(28 - i).padStart(2, "0"),
    month: "nov"
}));

const page = ref(1);
const totalPages = Math.ceil(orders.length / PAGE_SIZE);
const shown = computed(() => orders.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE));
</script>

<template>
  <div class="grid gap-4">
    <ListRowGroup label="Fullførte serviceordrer">
      <ListRowItem
        v-for="o in shown"
        :key="o.id"
      >
        <ListRowCard
          :meta="o.customer"
          :reference="o.number"
          :title="o.title"
          :to="`/service/${o.id}`"
        >
          <template #lead>
            <ListRowDate
              :day="o.day"
              :month="o.month"
            />
          </template>
          <template #status>
            <DetailStatusBadge
              label="Fullført"
              tone="ok"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
    <ListPager
      v-model:page="page"
      aria-label="Sider"
      :label="`Side ${page} av ${totalPages} (${orders.length} totalt)`"
      next-label="Neste side"
      previous-label="Forrige side"
      :total-pages="totalPages"
    />
  </div>
</template>
