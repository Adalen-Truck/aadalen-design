<script setup lang="ts">
import Button from "openvue/button";
import { ref } from "vue";

import { ActiveFilterChips } from "@aadalen/ui";

const ALL = [
    { key: "status", label: "Status: Utleid" },
    { key: "place", label: "Lokasjon: Orkanger" },
    { key: "year", label: "Årsmodell: 2018–2022" },
    { key: "hours", label: "Timer: under 5 000" }
];

const chips = ref([...ALL]);
</script>

<template>
  <div class="grid min-h-10 content-center">
    <ActiveFilterChips
      :chips="chips"
      reset-label="Nullstill filtre"
      @remove="chip => chips = chips.filter(c => c.key !== chip.key)"
      @reset="chips = []"
    />
    <p
      v-if="chips.length === 0"
      class="flex flex-wrap items-center gap-3 text-sm text-text-3"
    >
      No filter in force: nothing renders.
      <Button
        label="Put them back"
        size="small"
        variant="text"
        @click="chips = [...ALL]"
      />
    </p>
  </div>
</template>
