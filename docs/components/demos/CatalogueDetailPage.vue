<script setup lang="ts">
import Button from "openvue/button";

import { DetailFact, DetailFacts, DetailGlance, DetailGlanceItem, DetailPageLayout, DetailSection, DetailStatusBadge } from "@aadalen/ui";
</script>

<template>
  <div class="flex flex-col px-4 py-6">
    <DetailPageLayout
      :aside-width="340"
      title="Linde H25"
    >
      <template #subtitle>
        <DetailStatusBadge
          label="Utleid"
          tone="info"
        />
        <span class="font-mono text-[13px]">H2X391F01234</span>
      </template>
      <template #actions>
        <Button
          icon="pi pi-wrench"
          label="Bestill service"
        />
        <Button
          label="Meld feil"
          variant="text"
        />
      </template>
      <DetailGlance>
        <DetailGlanceItem
          label="Driftstimer"
          value="6 850"
        />
        <DetailGlanceItem
          label="Neste service"
          value="12. des"
        />
        <DetailGlanceItem
          label="Leie per måned"
          value="14 900 kr"
        />
      </DetailGlance>
      <DetailSection title="Maskindetaljer">
        <DetailFacts layout="rows">
          <DetailFact
            label="Årsmodell"
            value="2019"
          />
          <DetailFact
            label="Løftekapasitet"
            value="2 500 kg"
          />
        </DetailFacts>
      </DetailSection>
      <template #aside>
        <DetailSection
          size="sm"
          title="Leieavtale"
        >
          <DetailFacts>
            <DetailFact
              label="Kunde"
              value="Bygg & Anlegg AS"
            />
          </DetailFacts>
        </DetailSection>
      </template>
    </DetailPageLayout>
  </div>
</template>
