<script setup lang="ts">
import InputText from "openvue/inputtext";

import { FormField } from "@aadalen/ui";
</script>

<template>
  <div class="flex flex-col gap-4 rounded-card bg-paper p-5">
    <FormField
      id="kat-serienummer"
      v-slot="field"
      hint="Står på typeskiltet bak førersetet."
      label="Serienummer"
    >
      <InputText
        id="kat-serienummer"
        :aria-describedby="field.describedBy"
        class="font-mono"
        model-value="H2X391E01234"
      />
    </FormField>
    <FormField
      id="kat-kunde"
      v-slot="field"
      error="Skriv inn kundens navn."
      label="Kunde"
    >
      <InputText
        id="kat-kunde"
        :aria-describedby="field.describedBy"
        :invalid="field.invalid"
      />
    </FormField>
  </div>
</template>
