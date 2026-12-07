<script setup lang="ts">
import DatePicker from "openvue/datepicker";
import Select from "openvue/select";

import { FormField } from "@aadalen/ui";
</script>

<template>
  <div class="flex flex-col gap-4 rounded-card bg-paper p-5">
    <FormField
      id="kat-avdeling"
      v-slot="field"
      label="Avdeling"
    >
      <Select
        :aria-labelledby="field.labelId"
        model-value="Moelv"
        :options="['Moelv', 'Hamar', 'Gjøvik']"
      />
    </FormField>
    <FormField
      id="kat-periode"
      label="Leieperiode"
    >
      <DatePicker
        date-format="dd.mm.yy"
        icon-display="input"
        input-id="kat-periode"
        :model-value="[new Date(2027, 0, 11), new Date(2027, 0, 22)]"
        selection-mode="range"
        show-icon
      />
    </FormField>
  </div>
</template>
