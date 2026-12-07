<script setup lang="ts">
import DatePicker from "openvue/datepicker";
import InputText from "openvue/inputtext";
import Select from "openvue/select";
import { ref } from "vue";

import { FormField } from "@aadalen/ui";

const serienummer = ref("");
const kunde = ref("");
const maskin = ref<string>();
const levering = ref<Date>();

const maskiner = ["Linde H25", "Linde E20 PH", "Toyota Traigo 48", "Genie GS-1932"];
</script>

<template>
  <div class="grid gap-x-6 gap-y-5 sm:grid-cols-2">
    <FormField
      id="anatomi-serienummer"
      v-slot="field"
      hint="Står på typeskiltet bak førersetet."
      label="Serienummer"
    >
      <InputText
        id="anatomi-serienummer"
        v-model="serienummer"
        :aria-describedby="field.describedBy"
        autocomplete="off"
        class="font-mono"
        :invalid="field.invalid"
        placeholder="H2X391E01234"
      />
    </FormField>
    <FormField
      id="anatomi-kunde"
      v-slot="field"
      error="Skriv inn kundens navn."
      label="Kunde"
    >
      <InputText
        id="anatomi-kunde"
        v-model="kunde"
        :aria-describedby="field.describedBy"
        :invalid="field.invalid"
      />
    </FormField>
    <FormField
      id="anatomi-maskin"
      v-slot="field"
      label="Maskin"
    >
      <Select
        v-model="maskin"
        :aria-describedby="field.describedBy"
        :aria-labelledby="field.labelId"
        :invalid="field.invalid"
        :options="maskiner"
        placeholder="Velg maskin"
      />
    </FormField>
    <FormField
      id="anatomi-levering"
      v-slot="field"
      hint="Vi leverer mandag til fredag."
      label="Ønsket levering"
    >
      <DatePicker
        v-model="levering"
        :aria-describedby="field.describedBy"
        date-format="dd.mm.yy"
        icon-display="input"
        input-id="anatomi-levering"
        :invalid="field.invalid"
        placeholder="dd.mm.åååå"
        show-icon
      />
    </FormField>
  </div>
</template>
