<script setup lang="ts">
import InputNumber from "openvue/inputnumber";
import InputText from "openvue/inputtext";
import Textarea from "openvue/textarea";
import { ref } from "vue";

import { FormField } from "@aadalen/ui";

const ordrenr = ref("SO-40213");
const timer = ref(3.5);
const leie = ref(4950);
const notat = ref("Lekkasje fra hovedsylinder. Byttet pakningssett, testet med full last.");
</script>

<template>
  <div class="grid gap-x-6 gap-y-5 sm:grid-cols-2">
    <FormField
      id="ctl-ordrenr"
      label="Ordrenummer"
    >
      <InputText
        id="ctl-ordrenr"
        v-model="ordrenr"
        class="font-mono"
      />
    </FormField>
    <FormField
      id="ctl-arkivert"
      hint="Ordren er fakturert og kan ikke endres."
      label="Fakturert av"
    >
      <InputText
        id="ctl-arkivert"
        aria-describedby="ctl-arkivert-hint"
        disabled
        model-value="Tripletex, 14.11.2026"
      />
    </FormField>
    <FormField
      id="ctl-timer"
      label="Arbeidstimer"
    >
      <InputNumber
        v-model="timer"
        input-id="ctl-timer"
        locale="nb-NO"
        :max-fraction-digits="1"
        :min="0"
        :step="0.5"
        suffix=" t"
      />
    </FormField>
    <FormField
      id="ctl-leie"
      label="Leie per uke"
    >
      <InputNumber
        v-model="leie"
        currency="NOK"
        input-id="ctl-leie"
        locale="nb-NO"
        mode="currency"
      />
    </FormField>
    <FormField
      id="ctl-notat"
      class="sm:col-span-2"
      label="Utført arbeid"
    >
      <Textarea
        id="ctl-notat"
        v-model="notat"
        auto-resize
        rows="3"
      />
    </FormField>
  </div>
</template>
