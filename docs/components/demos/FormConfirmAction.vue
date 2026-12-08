<script setup lang="ts">
import Button from "openvue/button";

import { confirmAction, notifySuccess } from "@aadalen/ui";

let forsteGang = true;

// Stands in for the server: the first delete fails, to show where the error goes.
async function slettOrdre () {
    await new Promise(resolve => setTimeout(resolve, 900));
    if (forsteGang) {
        forsteGang = false;
        throw new Error("Ordren ble ikke slettet: den er allerede sendt til fakturering. Prøv igjen, eller avbryt.");
    }
}

async function slett () {
    const slettet = await confirmAction({
        header: "Slett serviceordre 40213?",
        message: "Ordren og timene som er ført på den slettes. Det kan ikke angres.",
        confirmLabel: "Slett",
        cancelLabel: "Avbryt",
        danger: true,
        action: slettOrdre
    });
    if (slettet) notifySuccess("Serviceordre 40213 er slettet.");
}
</script>

<template>
  <Button
    icon="pi pi-trash"
    label="Slett serviceordre"
    severity="secondary"
    variant="outlined"
    @click="slett"
  />
</template>
