<script setup lang="ts">
import Button from "openvue/button";
import Select from "openvue/select";
import Textarea from "openvue/textarea";
import { ref } from "vue";

import { FormField, notifyInfo, notifySuccess, PageLayout } from "@aadalen/ui";

const kind = ref("Reparasjon");
const description = ref("Lekker hydraulikkolje under løftemasten etter lengre bruk.");

const send = () => notifySuccess("Bestillingen er sendt til verkstedet.");
const call = () => notifyInfo("Ringer verkstedet, 22 90 40 00");
</script>

<template>
  <!-- The app shell's content padding, which the phone's nav bar bleeds over. -->
  <div class="min-h-[420px] bg-canvas px-4 py-6">
    <PageLayout
      back-label="Linde H25"
      subtitle="Linde H25 · 0412 · hos Bygg & Anlegg AS"
      title="Bestill service"
    >
      <div class="flex flex-col gap-4">
        <FormField
          id="bestill-type"
          label="Hva gjelder det?"
        >
          <template #default="{ labelId }">
            <Select
              v-model="kind"
              :aria-labelledby="labelId"
              fluid
              :options="['Service', 'Reparasjon', 'Kontroll']"
            />
          </template>
        </FormField>
        <FormField
          id="bestill-beskrivelse"
          hint="Når det skjer, og hva du ser eller hører."
          label="Beskriv feilen"
        >
          <template #default="{ describedBy }">
            <Textarea
              id="bestill-beskrivelse"
              v-model="description"
              :aria-describedby="describedBy"
              auto-resize
              fluid
              rows="3"
            />
          </template>
        </FormField>

        <!-- The desktop keeps its own submit: it ignores #mobile-actions. -->
        <div class="mobile:hidden">
          <Button
            label="Send bestilling"
            @click="send"
          />
        </div>
      </div>

      <!-- On a phone: the bar, in place of the dock. The primary last. -->
      <template #mobile-actions>
        <Button
          aria-label="Ring verkstedet"
          icon="pi pi-phone"
          severity="secondary"
          variant="outlined"
          @click="call"
        />
        <Button
          label="Send bestilling"
          @click="send"
        />
      </template>
    </PageLayout>
  </div>
</template>
