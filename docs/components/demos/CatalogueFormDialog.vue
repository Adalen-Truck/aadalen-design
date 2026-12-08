<script setup lang="ts">
import Button from "openvue/button";
import InputText from "openvue/inputtext";

import { FormField } from "@aadalen/ui";
</script>

<template>
  <!-- A still of a dialog over a dimmed page: the live one is fixed to the window. -->
  <div class="flex justify-center rounded-card bg-ink/40 px-8 py-6">
    <div class="w-full max-w-md rounded-card bg-paper shadow-hero">
      <p class="px-5 pb-2 pt-4 text-h3 text-text">
        Legg til kontaktperson
      </p>
      <div class="flex flex-col gap-4 px-5 py-2">
        <FormField
          id="kat-kontakt-navn"
          label="Navn"
        >
          <InputText
            id="kat-kontakt-navn"
            model-value="Kari Nordby"
          />
        </FormField>
        <FormField
          id="kat-kontakt-epost"
          label="E-post"
        >
          <InputText
            id="kat-kontakt-epost"
            model-value="kari@bygganlegg.no"
          />
        </FormField>
      </div>
      <div class="flex justify-end gap-2 px-5 pb-4 pt-3">
        <Button
          label="Avbryt"
          severity="secondary"
          variant="text"
        />
        <Button label="Legg til" />
      </div>
    </div>
  </div>
</template>
