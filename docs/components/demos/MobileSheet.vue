<script setup lang="ts">
import Button from "openvue/button";
import Textarea from "openvue/textarea";
import { ref } from "vue";

import { BottomSheet, FormField, notifySuccess } from "@aadalen/ui";

const open = ref(false);
const note = ref("");

function send () {
    open.value = false;
    note.value = "";
    notifySuccess("Feilen er meldt. Verkstedet tar kontakt i dag.");
}
</script>

<template>
  <div class="flex flex-col gap-3 bg-canvas p-4">
    <div>
      <p class="font-mono text-xs text-accent">
        0388
      </p>
      <h1 class="font-display text-xl font-semibold text-text">
        Genie GS-1932
      </h1>
      <p class="text-sm text-text-2">
        Saksløfter · Veidekke Logistikk, Vestby
      </p>
    </div>
    <Button
      icon="pi pi-exclamation-triangle"
      label="Meld feil på maskinen"
      severity="secondary"
      variant="outlined"
      @click="open = true"
    />

    <BottomSheet
      v-model="open"
      initial-focus="textarea"
      title="Meld feil"
    >
      <FormField
        id="meld-feil"
        hint="Verkstedet ser meldingen med en gang."
        label="Hva er galt med Genie GS-1932?"
      >
        <template #default="{ describedBy }">
          <Textarea
            id="meld-feil"
            v-model="note"
            :aria-describedby="describedBy"
            auto-resize
            fluid
            rows="4"
          />
        </template>
      </FormField>
      <template #footer>
        <Button
          class="w-full"
          :disabled="!note.trim()"
          label="Send til verkstedet"
          @click="send"
        />
      </template>
    </BottomSheet>
  </div>
</template>
