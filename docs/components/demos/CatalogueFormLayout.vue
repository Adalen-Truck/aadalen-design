<script setup lang="ts">
import Button from "openvue/button";
import Select from "openvue/select";
import Textarea from "openvue/textarea";

import { FormField } from "@aadalen/ui";
</script>

<template>
  <!-- A still of a form: filled in, nothing to press. -->
  <div class="rounded-card border border-border bg-paper shadow-card">
    <div class="border-b border-border px-5 py-3">
      <p class="text-h3 text-text">
        Ny serviceordre
      </p>
    </div>
    <div class="flex flex-col gap-4 px-5 py-4">
      <div class="grid grid-cols-2 gap-4">
        <FormField
          id="kat-so-kunde"
          v-slot="field"
          label="Kunde"
        >
          <Select
            :aria-labelledby="field.labelId"
            model-value="Bygg & Anlegg AS"
            :options="['Bygg & Anlegg AS']"
          />
        </FormField>
        <FormField
          id="kat-so-maskin"
          v-slot="field"
          label="Maskin"
        >
          <Select
            :aria-labelledby="field.labelId"
            model-value="Linde H25"
            :options="['Linde H25']"
          />
        </FormField>
      </div>
      <FormField
        id="kat-so-beskrivelse"
        label="Beskrivelse"
      >
        <Textarea
          id="kat-so-beskrivelse"
          model-value="Lekker hydraulikkolje fra løftesylinderen."
          rows="2"
        />
      </FormField>
    </div>
    <div class="flex justify-end gap-2 border-t border-border px-5 py-3">
      <Button
        label="Avbryt"
        severity="secondary"
        variant="text"
      />
      <Button label="Opprett serviceordre" />
    </div>
  </div>
</template>
