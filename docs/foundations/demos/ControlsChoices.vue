<script setup lang="ts">
import DatePicker from "openvue/datepicker";
import MultiSelect from "openvue/multiselect";
import Select from "openvue/select";
import { ref } from "vue";

import { FormField } from "@aadalen/ui";

const avdelinger = ["Moelv", "Hamar", "Gjøvik", "Lillehammer", "Elverum"];
const avdeling = ref("Moelv");
const teknikere = [
    { id: "ah", navn: "Anders Haugen" },
    { id: "ib", navn: "Ingrid Bakken" },
    { id: "ms", navn: "Magnus Strand" },
    { id: "sl", navn: "Sofie Lie" }
];
const valgte = ref(["ah", "ib"]);
const periode = ref<Date[]>([new Date(2027, 0, 11), new Date(2027, 0, 22)]);
</script>

<template>
  <div class="grid gap-x-6 gap-y-5 sm:grid-cols-2">
    <FormField
      id="ctl-avdeling"
      v-slot="field"
      label="Avdeling"
    >
      <Select
        v-model="avdeling"
        :aria-labelledby="field.labelId"
        :options="avdelinger"
      />
    </FormField>
    <FormField
      id="ctl-teknikere"
      v-slot="field"
      label="Teknikere"
    >
      <MultiSelect
        v-model="valgte"
        :aria-labelledby="field.labelId"
        display="chip"
        input-id="ctl-teknikere"
        option-label="navn"
        option-value="id"
        :options="teknikere"
        placeholder="Velg teknikere"
      />
    </FormField>
    <FormField
      id="ctl-periode"
      hint="Fra første til siste leiedag."
      label="Leieperiode"
    >
      <DatePicker
        v-model="periode"
        aria-describedby="ctl-periode-hint"
        date-format="dd.mm.yy"
        icon-display="input"
        input-id="ctl-periode"
        selection-mode="range"
        show-icon
      />
    </FormField>
  </div>
</template>
