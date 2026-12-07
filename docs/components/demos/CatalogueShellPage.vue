<script setup lang="ts">
import Button from "openvue/button";

import { DetailStatusBadge, PageLayout } from "@aadalen/ui";

const rows = [
    { ref: "0412", title: "Linde H25", meta: "Motvektstruck · Bygg & Anlegg AS", tone: "info", status: "Utleid" },
    { ref: "0517", title: "Toyota Traigo 48", meta: "Motvektstruck · Ådalen Oslo", tone: "ok", status: "Ledig" }
] as const;
</script>

<template>
  <PageLayout
    :gap="4"
    subtitle="Hele utleieparken, med hvor hver maskin står nå."
    title="Maskiner"
  >
    <template #actions>
      <Button
        label="Eksporter"
        severity="secondary"
        variant="outlined"
      />
      <Button
        icon="pi pi-plus"
        label="Ny maskin"
      />
    </template>
    <div class="flex flex-col gap-2">
      <div
        v-for="row in rows"
        :key="row.ref"
        class="flex items-center justify-between gap-3 rounded-card border border-border bg-paper px-4 py-3"
      >
        <div>
          <p class="font-mono text-xs text-accent">
            {{ row.ref }}
          </p>
          <p class="text-sm font-semibold text-text">
            {{ row.title }}
          </p>
          <p class="text-xs text-text-2">
            {{ row.meta }}
          </p>
        </div>
        <DetailStatusBadge
          :label="row.status"
          :tone="row.tone"
        />
      </div>
    </div>
  </PageLayout>
</template>
