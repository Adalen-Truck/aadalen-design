<script setup lang="ts">
import InputNumber from "openvue/inputnumber";
import InputText from "openvue/inputtext";

import { FormField } from "@aadalen/ui";
</script>

<template>
  <div class="flex flex-col gap-4 rounded-card bg-paper p-5">
    <FormField
      id="kat-ordrenr"
      label="Ordrenummer"
    >
      <InputText
        id="kat-ordrenr"
        class="font-mono"
        model-value="SO-40213"
      />
    </FormField>
    <FormField
      id="kat-leie"
      label="Leie per uke"
    >
      <InputNumber
        currency="NOK"
        input-id="kat-leie"
        locale="nb-NO"
        mode="currency"
        :model-value="4950"
      />
    </FormField>
  </div>
</template>
