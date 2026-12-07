<script setup lang="ts">
import { DetailGlance, DetailGlanceItem } from "@aadalen/ui";
</script>

<template>
  <div class="grid gap-8">
    <!-- A record's headline facts, under its title. -->
    <DetailGlance>
      <DetailGlanceItem
        label="Ordre"
        value="40213"
      >
        <template #sub>
          Opprettet 2. des
        </template>
      </DetailGlanceItem>
      <DetailGlanceItem
        label="Tekniker"
        value="Ole Hansen"
      />
      <DetailGlanceItem
        label="Timer brukt"
        value="3,5 t"
      >
        <template #sub>
          Av 6 t estimert
        </template>
      </DetailGlanceItem>
      <DetailGlanceItem
        label="Faktureres"
        muted
        value="Ikke ennå"
      />
    </DetailGlance>

    <!-- A page's key figures: the icon carries the tone, the figure stays in text colour. -->
    <DetailGlance>
      <DetailGlanceItem
        icon="pi pi-calendar"
        label="Planlagt"
        tone="accent"
        value="12"
      />
      <DetailGlanceItem
        icon="pi pi-clock"
        label="Pågår"
        tone="info"
        value="4"
      />
      <DetailGlanceItem
        icon="pi pi-exclamation-circle"
        label="Venter på deler"
        tone="warn"
        value="2"
      />
      <DetailGlanceItem
        icon="pi pi-times-circle"
        label="Forsinket"
        tone="danger"
        value="3"
      />
    </DetailGlance>
  </div>
</template>
