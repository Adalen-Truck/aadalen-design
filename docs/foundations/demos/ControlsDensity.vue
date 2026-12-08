<script setup lang="ts">
import Button from "openvue/button";
import DatePicker from "openvue/datepicker";
import IconField from "openvue/iconfield";
import InputIcon from "openvue/inputicon";
import InputText from "openvue/inputtext";
import Select from "openvue/select";
import { ref } from "vue";

const sok = ref("");
const status = ref("Alle statuser");
const fra = ref<Date>();
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <IconField class="min-w-56 flex-1">
      <InputIcon class="pi pi-search" />
      <InputText
        v-model="sok"
        aria-label="Søk i maskiner"
        class="w-full"
        placeholder="Søk på modell eller serienummer"
      />
    </IconField>
    <Select
      v-model="status"
      aria-label="Status"
      :options="['Alle statuser', 'Ledig', 'Utleid', 'På service']"
    />
    <DatePicker
      v-model="fra"
      aria-label="Ledig fra"
      date-format="dd.mm.yy"
      icon-display="input"
      placeholder="Ledig fra"
      show-icon
    />
    <Button
      icon="pi pi-download"
      label="Eksporter"
      severity="secondary"
      variant="outlined"
    />
    <Button
      icon="pi pi-plus"
      label="Ny maskin"
    />
  </div>
</template>
