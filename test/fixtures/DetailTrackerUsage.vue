<script setup lang="ts">
// Type-checked by `pnpm typecheck` (vue-tsc): how every app writes the
// tracker's name. Before 0.9.2 this failed with the required `ariaLabel` missing.
import DetailTracker from "../../src/components/detail/DetailTracker.vue";
</script>

<template>
  <DetailTracker
    aria-label="Ordrens fremdrift"
    :labels="{ done: 'Ferdig', current: 'Nå' }"
    :steps="[{ key: 'bestilt', label: 'Bestilt', state: 'done' }, { key: 'levert', label: 'Levert', state: 'now' }]"
  />
</template>
