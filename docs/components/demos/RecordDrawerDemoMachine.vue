<script setup lang="ts">
import Button from "openvue/button";
import InputText from "openvue/inputtext";
import { computed, ref } from "vue";

import { RouterLink } from "vue-router";

import {
    DetailFact, DetailFacts, DetailPageLayout, DetailSection, DetailStatusBadge, FormField, notifyInfo, onBeforeRecordLeave, useInRecordDrawer
} from "@aadalen/ui";

import { machines } from "./record-drawer-machines";

// The record route's page, unchanged for the drawer: DetailPageLayout renders
// compactly there by itself. «Rediger» shows the unsaved-changes guard.
const props = defineProps<{ id: string }>();
const machine = computed(() => machines.find(row => row.id === props.id));

const editing = ref(false);
const location = ref("");
const changed = computed(() => editing.value && location.value !== machine.value?.location);
function edit () {
    location.value = machine.value?.location ?? "";
    editing.value = true;
}
onBeforeRecordLeave(() => !changed.value || window.confirm("Forkaste endringene?"));
// An app's page goes back through its breadcrumbs, in the app's topbar; the
// demo has no topbar, so its page carries the link itself.
const inDrawer = useInRecordDrawer();
</script>

<template>
  <DetailPageLayout :title="machine?.model ?? 'Fant ikke maskinen'">
    <template
      v-if="machine"
      #subtitle
    >
      <DetailStatusBadge
        :label="machine.status.label"
        :tone="machine.status.tone"
      />
      <span class="font-mono text-meta">{{ machine.serial }}</span>
      <span>{{ machine.category }}</span>
    </template>
    <template #actions>
      <Button
        icon="pi pi-wrench"
        label="Bestill service"
        @click="notifyInfo('Service bestilt')"
      />
      <Button
        icon="pi pi-pencil"
        label="Rediger"
        variant="text"
        @click="edit"
      />
    </template>

    <RouterLink
      v-if="!inDrawer"
      class="mb-4 inline-block text-meta text-accent"
      :to="{ name: 'maskiner' }"
    >
      ‹ Maskiner
    </RouterLink>
    <DetailSection
      v-if="machine"
      title="Maskindetaljer"
    >
      <div
        v-if="editing"
        class="flex flex-col gap-3"
      >
        <FormField
          id="demo-lokasjon"
          label="Lokasjon"
        >
          <InputText
            id="demo-lokasjon"
            v-model="location"
          />
        </FormField>
        <p class="text-meta text-text-3">
          Endre lokasjonen og lukk: du blir spurt først.
        </p>
      </div>
      <DetailFacts
        v-else
        layout="rows"
      >
        <DetailFact
          label="Lokasjon"
          :value="machine.location"
        />
        <DetailFact
          label="Timer"
          :value="machine.hours.toLocaleString('nb-NO')"
        />
        <DetailFact
          :empty="!machine.customer"
          label="Kunde"
          :value="machine.customer ?? 'Ingen'"
        />
      </DetailFacts>
    </DetailSection>

    <template #aside>
      <DetailSection title="Siste service">
        <p class="text-text-2">
          Periodisk service 6 000 timer · Ole Hansen · 2. des
        </p>
      </DetailSection>
    </template>
  </DetailPageLayout>
</template>
