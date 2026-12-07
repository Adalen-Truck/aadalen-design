<script setup lang="ts">
import Button from "openvue/button";

import {
    Callout, DetailActionRow, DetailContact, DetailFact, DetailFacts, DetailFileRow, DetailGlance, DetailGlanceItem,
    DetailPageLayout, DetailSection, DetailStatusBadge, DetailTracker, notifyInfo, notifySuccess, type DetailCrumb
} from "@aadalen/ui";

import PatternFrame from "./PatternFrame.vue";
import { PATTERN_ORDER as order } from "./PatternServiceOrderData";

/** The trail in the topbar: the list it came from, then this record. */
const crumbs: DetailCrumb[] = [
    { label: "Service", to: "/patterns/list-page.html" },
    { label: `Ordre ${order.number}` }
];

function approve (): void {
    notifySuccess("Tilleggsarbeidet er godkjent. Teknikeren bytter kjettingene i dag.");
}
</script>

<template>
  <PatternFrame active-tab="service">
    <DetailPageLayout
      :aside-width="340"
      back-label="Service"
      :crumbs="crumbs"
      crumbs-label="Brødsmulesti"
      :title="order.title"
      @back="notifyInfo('Tilbake til Service')"
    >
      <!-- Badge · reference · context, on one baseline. -->
      <template #subtitle>
        <DetailStatusBadge
          label="Venter på deg"
          tone="warn"
        />
        <span class="font-mono text-[13px] font-medium text-text-2">Ordre {{ order.number }}</span>
        <span
          aria-hidden="true"
          class="mobile:hidden"
        >·</span>
        <span class="mobile:hidden">{{ order.customer }}</span>
      </template>

      <!-- ── Main column ─────────────────────────────────────────────── -->
      <!-- Sized to content: the technician's name must not be cut to give
           the time an equal share. -->
      <DetailGlance fit>
        <DetailGlanceItem
          label="Avtalt tid"
          :value="order.date"
        >
          <template #sub>
            {{ order.time }}
          </template>
        </DetailGlanceItem>
        <DetailGlanceItem
          label="Tekniker"
          :value="order.technician"
        >
          <template #sub>
            Ådalen Lillestrøm
          </template>
        </DetailGlanceItem>
        <DetailGlanceItem
          label="Sted"
          :value="order.site"
        >
          <template #sub>
            {{ order.address }}
          </template>
        </DetailGlanceItem>
      </DetailGlance>

      <!-- What the reader must do, where they cannot miss it. -->
      <Callout
        class="mt-6"
        title="Godkjenn tilleggsarbeid"
        tone="warn"
      >
        Teknikeren fant slitte løftekjettinger. Bytte koster 6 850 kr eks. mva.
        og kan gjøres i dag.
        <template #action>
          <Button
            label="Se tilbudet"
            severity="secondary"
            size="small"
            variant="outlined"
            @click="notifyInfo('Tilbudet åpnes som PDF.')"
          />
        </template>
      </Callout>

      <!-- Where the job is: the one raised card on the page. -->
      <DetailTracker
        aria-label="Oppdragets fremdrift"
        class="mt-6"
        :labels="{ done: 'fullført', current: 'nå' }"
        :steps="order.steps"
      >
        <template #footer>
          <p class="flex items-start gap-2">
            <i
              aria-hidden="true"
              class="pi pi-map-marker mt-0.75 text-[12px] text-text-3"
            />
            <span>Teknikeren har vært på stedet siden 08:12.</span>
          </p>
        </template>
      </DetailTracker>

      <DetailSection title="Arbeid som skal gjøres">
        <p class="max-w-[72ch] text-sm leading-relaxed text-text">
          Lovpålagt årskontroll etter forskrift om utførelse av arbeid, med
          kontroll av løfteinnretning, bremser, styring og sikkerhetsutstyr.
          Kontrollen dokumenteres i en rapport og et oppdatert sertifikat.
        </p>
      </DetailSection>

      <DetailSection title="Maskin">
        <DetailFacts layout="rows">
          <DetailFact
            label="Modell"
            :value="order.machine"
          />
          <DetailFact
            label="Serienummer"
            mono
            :value="order.serial"
          />
          <DetailFact
            label="Årsmodell"
            value="2019"
          />
          <DetailFact
            label="Driftstimer"
            value="4 210 t"
          />
          <DetailFact
            label="Forrige kontroll"
            value="12. des. 2025"
          />
        </DetailFacts>
      </DetailSection>

      <DetailSection
        :count="order.files.length"
        title="Dokumenter"
      >
        <DetailFileRow
          v-for="file in order.files"
          :key="file.name"
          :meta="file.meta"
          :name="file.name"
        />
      </DetailSection>

      <!-- ── Side column ─────────────────────────────────────────────── -->
      <!-- One primary, the rest ghost: they head the side column, and move
           under the title when the columns stack. -->
      <template #actions>
        <Button
          icon="pi pi-check"
          label="Godkjenn tilleggsarbeid"
          @click="approve"
        />
        <Button
          icon="pi pi-calendar"
          label="Flytt avtalen"
          severity="secondary"
          variant="text"
          @click="notifyInfo('Her velger du et nytt tidspunkt.')"
        />
        <Button
          icon="pi pi-times"
          label="Avbestill"
          severity="secondary"
          variant="text"
          @click="notifyInfo('Her bekrefter du avbestillingen.')"
        />
      </template>

      <template #aside>
        <DetailSection
          size="sm"
          title="Ordreinformasjon"
        >
          <DetailFacts>
            <DetailFact
              label="Ordrenummer"
              mono
              :value="order.number"
            />
            <DetailFact
              label="Bestilt"
              value="2. des. 2026"
            />
            <DetailFact
              label="Bestilt av"
              value="Kari Nordmann"
            />
            <DetailFact
              label="Deres referanse"
              mono
              value="PO-7781"
            />
          </DetailFacts>
        </DetailSection>
        <DetailSection
          size="sm"
          title="Kontakt hos Ådalen"
        >
          <DetailContact
            :name="order.technician"
            role="Servicetekniker, Lillestrøm"
          />
          <DetailActionRow
            href="tel:+4792241870"
            icon="pi pi-phone"
            label="Telefon"
            value="922 41 870"
          />
          <DetailActionRow
            href="mailto:service@aadalen.no"
            icon="pi pi-envelope"
            label="E-post"
            value="service@aadalen.no"
          />
        </DetailSection>
      </template>

      <!-- ── Phone: the page's own footer, in place of the dock ──────── -->
      <template #mobile-actions>
        <Button
          aria-label="Ring teknikeren"
          as="a"
          href="tel:+4792241870"
          icon="pi pi-phone"
          severity="secondary"
          variant="outlined"
        />
        <Button
          label="Godkjenn tillegg"
          @click="approve"
        />
      </template>
    </DetailPageLayout>
  </PatternFrame>
</template>
