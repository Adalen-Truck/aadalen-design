<script setup lang="ts">
import { DetailStatusBadge } from "@aadalen/ui";
</script>

<template>
  <div class="grid gap-5">
    <div class="flex flex-wrap items-center gap-2">
      <DetailStatusBadge
        label="Fullført"
        tone="ok"
      />
      <DetailStatusBadge
        label="Planlagt"
        tone="info"
      />
      <DetailStatusBadge
        label="Venter på svar"
        tone="warn"
      />
      <DetailStatusBadge
        label="Forfalt"
        tone="danger"
      />
      <DetailStatusBadge
        label="Kansellert"
        tone="neutral"
      />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <DetailStatusBadge
        icon="pi pi-send"
        label="Bud sendt"
        tone="info"
      />
      <DetailStatusBadge
        icon="pi pi-truck"
        label="Under levering"
        tone="info"
      />
      <DetailStatusBadge
        icon="pi pi-ban"
        label="Hoppet over"
        tone="neutral"
      />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <DetailStatusBadge
        label="Sendt"
        mark="dot"
        size="sm"
        tone="ok"
      />
      <DetailStatusBadge
        label="Pågår"
        mark="dot"
        size="sm"
        tone="info"
      />
      <DetailStatusBadge
        label="Mangler signatur"
        mark="dot"
        size="sm"
        tone="warn"
      />
      <DetailStatusBadge
        label="Feilet"
        mark="dot"
        size="sm"
        tone="danger"
      />
      <DetailStatusBadge
        label="Utkast"
        mark="dot"
        size="sm"
        tone="neutral"
      />
    </div>
  </div>
</template>
