<script setup lang="ts">
import { DetailCard, DetailStatusBadge, type DetailStatusTone } from "@aadalen/ui";

type Visit = { id: string; date: string; title: string; who: string; note: string; status: { label: string; tone: DetailStatusTone } };

const visits: Visit[] = [
    { id: "v3", date: "7. des", title: "Periodisk service 6 000 timer", who: "Ole Hansen", note: "Skifte hydraulikkfilter, sjekke gaffelkjeder", status: { label: "Pågår", tone: "info" } },
    { id: "v2", date: "14. okt", title: "Bytte av gaffelkjede", who: "Kari Lund", note: "Kjede byttet på begge sider, 2 t", status: { label: "Fullført", tone: "ok" } },
    { id: "v1", date: "3. jun", title: "Sakkyndig kontroll", who: "Per Moen", note: "Godkjent uten anmerkninger", status: { label: "Fullført", tone: "ok" } }
];
</script>

<template>
  <ul class="grid grid-cols-[minmax(0,1fr)] gap-2">
    <!-- `highlighted`: the visit this page is about. -->
    <DetailCard
      v-for="visit in visits"
      :key="visit.id"
      :highlighted="visit.id === 'v3'"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[13px] text-text-3">
            {{ visit.date }} · {{ visit.who }}
          </p>
          <p class="font-semibold text-text">
            {{ visit.title }}
          </p>
          <p class="truncate text-[13px] text-text-2">
            {{ visit.note }}
          </p>
        </div>
        <DetailStatusBadge
          class="shrink-0"
          v-bind="visit.status"
        />
      </div>
    </DetailCard>
  </ul>
</template>
