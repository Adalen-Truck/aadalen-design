<script setup lang="ts">
import { DetailTracker, type DetailTrackerStep } from "@aadalen/ui";

const steps: DetailTrackerStep[] = [
    { key: "received", label: "Mottatt", state: "done", note: "28. nov" },
    { key: "confirmed", label: "Bekreftet", state: "done", note: "29. nov" },
    { key: "packed", label: "Klar til utkjøring", state: "now" },
    { key: "delivered", label: "Levert", state: "todo" }
];
</script>

<template>
  <DetailTracker
    aria-label="Ordrens fremdrift"
    :labels="{ done: 'fullført', current: 'nåværende steg' }"
    :steps="steps"
  />
</template>
