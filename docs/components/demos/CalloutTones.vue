<script setup lang="ts">
import Button from "openvue/button";

import { Callout } from "@aadalen/ui";
</script>

<template>
  <div class="flex flex-col gap-3">
    <Callout title="Budet ditt er sendt">
      Du får svar på e-post når Ådalen har sett på det, vanligvis innen to arbeidsdager.
    </Callout>
    <Callout
      title="Budet ditt er akseptert"
      tone="ok"
    >
      Ordrebekreftelsen kommer på e-post i løpet av dagen.
    </Callout>
    <Callout
      title="Signer leieavtalen"
      tone="warn"
    >
      Maskinen kan ikke leveres før avtalen er signert.
      <template #action>
        <Button
          label="Signer nå"
          size="small"
        />
      </template>
    </Callout>
    <Callout
      title="Vi fikk ikke hentet servicehistorikken"
      tone="danger"
    >
      Prøv igjen om litt. Ordren og dokumentene er ikke berørt.
    </Callout>
    <Callout
      icon="pi pi-key"
      role="note"
      tone="neutral"
    >
      Kontaktpersonene ser bare maskinene til sitt eget firma.
    </Callout>
  </div>
</template>
