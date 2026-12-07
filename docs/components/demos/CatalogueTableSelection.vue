<script setup lang="ts">
import Button from "openvue/button";

import { DetailStatusBadge, ListRowCard, ListRowIcon } from "@aadalen/ui";
</script>

<template>
  <!-- A still: the live bar is fixed to the window, so it is drawn in place here. -->
  <div class="grid gap-2">
    <ul class="grid grid-cols-[minmax(0,1fr)] gap-2">
      <ListRowCard
        meta="Trondheim · 6 850 timer"
        reference="H2X391F01234"
        selected
        selecting
        title="Linde H25"
      >
        <template #lead>
          <ListRowIcon icon="pi pi-truck" />
        </template>
        <template #status>
          <DetailStatusBadge
            label="Service snart"
            tone="warn"
          />
        </template>
      </ListRowCard>
      <ListRowCard
        meta="Trondheim · 2 140 timer"
        reference="E1X386W05521"
        selecting
        title="Linde E20"
      >
        <template #lead>
          <ListRowIcon icon="pi pi-truck" />
        </template>
        <template #status>
          <DetailStatusBadge
            label="I orden"
            tone="ok"
          />
        </template>
      </ListRowCard>
    </ul>
    <div class="bottom-bar-surface mt-2 flex items-center justify-between gap-3 border-t px-4 py-3">
      <span class="text-sm font-semibold text-text">1 valgt</span>
      <Button
        icon="pi pi-wrench"
        label="Bestill service (1)"
      />
    </div>
  </div>
</template>
