<script setup lang="ts">
import Button from "openvue/button";

import {
    DetailActionRow, DetailCard, DetailContact, DetailFact, DetailFacts, DetailFileRow, DetailGlance,
    DetailGlanceItem, DetailPageLayout, DetailSection, DetailStatusBadge, notifyInfo
} from "@aadalen/ui";

const jobs = [
    { id: 40213, title: "Periodisk service 6 000 timer", meta: "Ole Hansen · 2. des", status: { label: "Pågår", tone: "info" as const } },
    { id: 39870, title: "Bytte av gaffelkjede", meta: "Kari Lund · 14. okt", status: { label: "Fullført", tone: "ok" as const } }
];
</script>

<template>
  <!-- In an app the shell's <main> pads the page; the layout bleeds back over it. -->
  <div class="flex flex-col px-4 py-6 md:px-6 lg:px-8">
    <DetailPageLayout
      back-label="Maskiner"
      title="Linde H25"
      @back="notifyInfo('Tilbake til Maskiner')"
    >
      <template #subtitle>
        <DetailStatusBadge
          label="Utleid"
          tone="info"
        />
        <span class="font-mono text-[13px]">H2X391F01234</span>
        <span>Motvektstruck · Trondheim</span>
      </template>

      <template #actions>
        <Button
          icon="pi pi-wrench"
          label="Bestill service"
        />
        <Button
          icon="pi pi-exclamation-triangle"
          label="Meld feil"
          variant="text"
        />
        <Button
          icon="pi pi-download"
          label="Servicehistorikk"
          variant="text"
        />
      </template>

      <DetailGlance>
        <DetailGlanceItem
          label="Driftstimer"
          value="6 850"
        >
          <template #sub>
            Avlest 2. des
          </template>
        </DetailGlanceItem>
        <DetailGlanceItem
          label="Neste service"
          value="12. des"
        >
          <template #sub>
            Om 5 dager
          </template>
        </DetailGlanceItem>
        <DetailGlanceItem
          label="Leieperiode"
          value="1. nov – 31. jan"
        />
        <DetailGlanceItem
          label="Leie per måned"
          value="14 900 kr"
        >
          <template #sub>
            Eks. mva
          </template>
        </DetailGlanceItem>
      </DetailGlance>

      <DetailSection title="Maskindetaljer">
        <DetailFacts layout="rows">
          <DetailFact
            label="Merke og modell"
            value="Linde H25 D"
          />
          <DetailFact
            label="Årsmodell"
            value="2019"
          />
          <DetailFact
            label="Serienummer"
            mono
            value="H2X391F01234"
          />
          <DetailFact
            label="Løftekapasitet"
            value="2 500 kg"
          />
          <DetailFact
            label="Løftehøyde"
            value="4 700 mm"
          />
          <DetailFact
            empty
            label="Påmontert utstyr"
            value="Ikke oppgitt"
          />
        </DetailFacts>
      </DetailSection>

      <DetailSection
        :count="jobs.length"
        title="Service"
      >
        <ul class="grid grid-cols-[minmax(0,1fr)] gap-2">
          <DetailCard
            v-for="job in jobs"
            :key="job.id"
            :highlighted="job.id === 40213"
          >
            <div class="flex items-baseline justify-between gap-3">
              <span class="min-w-0">
                <span class="block font-mono text-[13px] text-accent">Ordre {{ job.id }}</span>
                <span class="block font-semibold text-text">{{ job.title }}</span>
                <span class="block text-[13px] text-text-3">{{ job.meta }}</span>
              </span>
              <DetailStatusBadge v-bind="job.status" />
            </div>
          </DetailCard>
        </ul>
      </DetailSection>

      <DetailSection
        count="2"
        title="Dokumenter"
      >
        <DetailFileRow
          href="#"
          meta="PDF · 184 kB · 1. nov"
          name="Leieavtale LA-2026-0412.pdf"
        />
        <DetailFileRow
          href="#"
          meta="PDF · 92 kB · 14. okt"
          name="Sakkyndig kontroll 2026.pdf"
        />
      </DetailSection>

      <template #aside>
        <DetailSection
          size="sm"
          title="Leieavtale"
        >
          <DetailFacts>
            <DetailFact
              label="Avtale"
              mono
              value="LA-2026-0412"
            />
            <DetailFact
              label="Kunde"
              value="Bygg & Anlegg AS"
            />
            <DetailFact
              label="Leveringsadresse"
              value="Sluppenvegen 10, 7037 Trondheim"
            />
          </DetailFacts>
        </DetailSection>
        <DetailSection
          size="sm"
          title="Din kontakt"
        >
          <DetailContact
            name="Kari Lund"
            role="Servicekoordinator, Ådalen"
          />
          <DetailActionRow
            href="tel:+4773000000"
            icon="pi pi-phone"
            label="Telefon"
            value="73 00 00 00"
          />
          <DetailActionRow
            href="mailto:service@aadalen.no"
            icon="pi pi-envelope"
            label="E-post"
            value="service@aadalen.no"
          />
        </DetailSection>
      </template>

      <template #mobile-actions>
        <Button
          label="Meld feil"
          severity="secondary"
          variant="outlined"
        />
        <Button label="Bestill service" />
      </template>
    </DetailPageLayout>
  </div>
</template>
