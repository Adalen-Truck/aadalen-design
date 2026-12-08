<script setup lang="ts">
import Button from "openvue/button";
import { ref } from "vue";

import { ConfirmDialog, notifySuccess } from "@aadalen/ui";

// Deleting: red, and the first try fails to show where the error goes.
const slettSynlig = ref(false);
const sletter = ref(false);
const slettFeil = ref<string>();
let forsteGang = true;

async function slett () {
    slettFeil.value = undefined;
    sletter.value = true;
    await new Promise(resolve => setTimeout(resolve, 900));
    sletter.value = false;
    if (forsteGang) {
        forsteGang = false;
        slettFeil.value = "Ordren ble ikke slettet: den er allerede sendt til fakturering. Prøv igjen, eller avbryt.";
        return;
    }
    slettSynlig.value = false;
    notifySuccess("Serviceordre 40213 er slettet.");
}

// Sending to a customer: hard to take back, but not destructive, so not red.
const sendSynlig = ref(false);
const sender = ref(false);

async function send () {
    sender.value = true;
    await new Promise(resolve => setTimeout(resolve, 900));
    sender.value = false;
    sendSynlig.value = false;
    notifySuccess("Tilbudet er sendt til Bygg & Anlegg AS.");
}
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Button
      icon="pi pi-trash"
      label="Slett serviceordre"
      severity="secondary"
      variant="outlined"
      @click="slettSynlig = true; slettFeil = undefined"
    />
    <Button
      icon="pi pi-send"
      label="Send tilbud"
      @click="sendSynlig = true"
    />
  </div>

  <ConfirmDialog
    v-model:visible="slettSynlig"
    cancel-label="Avbryt"
    confirm-label="Slett"
    danger
    :error="slettFeil"
    header="Slett serviceordre 40213?"
    :loading="sletter"
    @confirm="slett"
  >
    <p>
      Ordren, timene og delene som er ført på den, slettes for godt.
      Teknikeren mister den fra telefonen.
    </p>
  </ConfirmDialog>

  <ConfirmDialog
    v-model:visible="sendSynlig"
    cancel-label="Avbryt"
    confirm-label="Send tilbud"
    header="Send tilbudet til kunden?"
    :loading="sender"
    @confirm="send"
  >
    <p>
      Kari Nordby i Bygg & Anlegg AS får tilbudet på e-post, med leie av
      Linde H25 fra 1. februar. Du kan ikke endre det etterpå, bare sende et nytt.
    </p>
  </ConfirmDialog>
</template>
