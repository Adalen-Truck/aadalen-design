<script setup lang="ts">
import { DetailTracker, type DetailTrackerStep } from "@aadalen/ui";

const order: DetailTrackerStep[] = [
    { key: "received", label: "Mottatt", state: "done", note: "28. nov" },
    { key: "confirmed", label: "Bekreftet", state: "done", note: "29. nov" },
    { key: "packed", label: "Klar til utkjøring", state: "now", note: "Fra Trondheim" },
    { key: "delivered", label: "Levert", state: "todo" }
];

const tradeIn: DetailTrackerStep[] = [
    { key: "sent", label: "Sendt inn", state: "done", note: "2. des" },
    { key: "assessed", label: "Vurdert", state: "done", note: "4. des" },
    { key: "offer", label: "Tilbud gitt", state: "now", attention: true, note: "Venter på deg" },
    { key: "agreed", label: "Avtalt", state: "todo" },
    { key: "collected", label: "Hentet", state: "todo" }
];

const labels = { done: "fullført", current: "nåværende steg" };
</script>

<template>
  <div class="grid gap-5">
    <DetailTracker
      aria-label="Ordrens fremdrift"
      :labels="labels"
      :steps="order"
    >
      <template #footer>
        <span>Leveres av Ådalen Transport, forventet 9. des mellom 08 og 12.</span>
      </template>
    </DetailTracker>
    <DetailTracker
      aria-label="Innbyttets fremdrift"
      :labels="labels"
      :steps="tradeIn"
    />
  </div>
</template>
