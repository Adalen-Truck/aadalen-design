<script setup lang="ts">
/**
 * The record page on a phone, spelled out. In the app nobody writes this:
 * DetailPageLayout draws the nav bar, the title, the main column then the
 * side column, and its `#mobile-actions` in MobileActionBar. The frame here
 * is a phone's width while the window is not, and those parts decide by the
 * window, so the demo puts the phone's parts together itself.
 */
import Button from "openvue/button";
import { useTemplateRef } from "vue";

import {
    Callout, DetailActionRow, DetailContact, DetailFact, DetailFacts, DetailFileRow, DetailNavBar, DetailSection,
    DetailStatusBadge, DetailTracker, notifyInfo, notifySuccess, useTitleUnderNav
} from "@aadalen/ui";

import { PATTERN_ORDER as order } from "./PatternServiceOrderData";

// The bar takes the title once the h1 has scrolled out of the screen.
const titleShown = useTitleUnderNav(useTemplateRef<HTMLElement>("title"), { root: useTemplateRef<HTMLElement>("screen") });

function approve (): void {
    notifySuccess("Tilleggsarbeidet er godkjent. Teknikeren bytter kjettingene i dag.");
}
</script>

<template>
  <!-- The phone's screen; the padding is the app's content padding, which
       the nav bar bleeds over. -->
  <div
    ref="screen"
    class="h-[720px] overflow-y-auto bg-(--detail-surface)"
  >
    <div class="px-4 pt-6 pb-[calc(var(--action-bar-clearance)+1rem)]">
      <DetailNavBar
        back-label="Service"
        :title="order.title"
        :title-shown="titleShown"
        @back="notifyInfo('Tilbake til Service')"
      />

      <h1
        ref="title"
        class="mt-1 font-display text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-text"
      >
        {{ order.title }}
      </h1>
      <!-- One line on a phone: the customer steps aside. -->
      <div class="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-[13.5px] text-text-3">
        <DetailStatusBadge
          label="Venter på deg"
          tone="warn"
        />
        <span class="font-mono text-[13px] font-medium text-text-2">Ordre {{ order.number }}</span>
      </div>

      <!-- What DetailGlance `fit` turns into by itself under 640px: label and
           value rows. In the app the page keeps its DetailGlance. -->
      <DetailFacts
        class="mt-5 border-y border-border"
        layout="rows"
      >
        <DetailFact
          label="Avtalt tid"
          :value="`${order.date}, ${order.time}`"
        />
        <DetailFact
          label="Tekniker"
          :value="order.technician"
        />
        <DetailFact
          label="Sted"
          :value="`${order.address}, ${order.site}`"
        />
      </DetailFacts>

      <Callout
        class="mt-5"
        title="Godkjenn tilleggsarbeid"
        tone="warn"
      >
        Teknikeren fant slitte løftekjettinger. Bytte koster 6 850 kr eks. mva.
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

      <!-- Narrow, the tracker runs down the card by itself. -->
      <DetailTracker
        aria-label="Oppdragets fremdrift"
        class="mt-5"
        :labels="{ done: 'fullført', current: 'nå' }"
        :steps="order.steps"
      />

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
            label="Driftstimer"
            value="4 210 t"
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

      <!-- The side column follows the main one. -->
      <DetailSection title="Kontakt hos Ådalen">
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
      </DetailSection>
    </div>

    <!-- Stands in for MobileActionBar, which renders only when the window is
         a phone: the page's own footer, in place of the dock. One primary,
         last; an icon-only button before it. -->
    <div class="bottom-bar-surface fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t px-5 pt-3 pb-3">
      <Button
        aria-label="Ring teknikeren"
        as="a"
        class="size-12 shrink-0"
        href="tel:+4792241870"
        icon="pi pi-phone"
        severity="secondary"
        variant="outlined"
      />
      <Button
        class="h-12 flex-1 justify-center text-[15px]"
        label="Godkjenn tillegg"
        @click="approve"
      />
    </div>
  </div>
</template>
