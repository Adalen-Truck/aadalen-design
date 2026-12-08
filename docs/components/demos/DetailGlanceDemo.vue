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

    <!-- The same key figures as cards: a status or statistics page, a register's summary. -->
    <DetailGlance variant="cards">
      <DetailGlanceItem
        icon="pi pi-sync"
        label="Synkronisert i dag"
        tone="accent"
        value="1 284"
      >
        <template #sub>
          Sist kl. 14:05
        </template>
      </DetailGlanceItem>
      <DetailGlanceItem
        icon="pi pi-check-circle"
        label="Fullført"
        tone="ok"
        value="7"
      />
      <DetailGlanceItem
        icon="pi pi-clock"
        label="Venter"
        tone="warn"
        value="2"
      />
      <DetailGlanceItem
        icon="pi pi-times-circle"
        label="Feilet"
        tone="danger"
        value="0"
      />
    </DetailGlance>
  </div>
</template>
