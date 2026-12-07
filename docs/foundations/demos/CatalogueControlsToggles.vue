<script setup lang="ts">
import Checkbox from "openvue/checkbox";
import RadioButton from "openvue/radiobutton";
import ToggleSwitch from "openvue/toggleswitch";
</script>

<template>
  <div class="flex flex-col gap-3 rounded-card bg-paper p-5 text-text">
    <div class="flex items-center gap-2">
      <Checkbox
        binary
        input-id="kat-gafler"
        :model-value="true"
      />
      <label for="kat-gafler">Gafler 1200 mm</label>
    </div>
    <div class="flex items-center gap-2">
      <RadioButton
        input-id="kat-el"
        model-value="el"
        name="kat-drivstoff"
        value="el"
      />
      <label for="kat-el">Elektrisk</label>
    </div>
    <div class="flex items-center gap-3">
      <ToggleSwitch
        input-id="kat-varsel"
        :model-value="true"
      />
      <label for="kat-varsel">E-post før service forfaller</label>
    </div>
    <div class="flex items-center gap-3">
      <ToggleSwitch
        input-id="kat-sms"
        :model-value="false"
      />
      <label for="kat-sms">SMS når maskinen er klar</label>
    </div>
  </div>
</template>
