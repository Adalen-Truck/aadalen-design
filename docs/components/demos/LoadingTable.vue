<script setup lang="ts">
import SelectButton from "openvue/selectbutton";
import { ref } from "vue";

import { TableSkeleton } from "@aadalen/ui";

// The kit's table, or a compact one: OpenVue's small DataTable, as a dense register draws it.
const density = ref<"comfortable" | "compact">("comfortable");
</script>

<template>
  <div class="grid gap-3">
    <SelectButton
      v-model="density"
      :allow-empty="false"
      aria-label="Tetthet"
      :options="['comfortable', 'compact']"
      size="small"
    />
    <!-- Five columns as wide as the agreements table's: number, machine, customer, period, price. -->
    <TableSkeleton
      :columns="['9rem', '22%', '28%', '20%', '8rem']"
      :density="density"
      :rows="6"
    />
  </div>
</template>
