<script setup lang="ts">
import Checkbox from "openvue/checkbox";
import RadioButton from "openvue/radiobutton";
import ToggleSwitch from "openvue/toggleswitch";
import { ref } from "vue";

const utstyr = ref(["gafler", "sideforskyver"]);
const tilbehor = [
    { value: "gafler", label: "Gafler 1200 mm" },
    { value: "sideforskyver", label: "Sideforskyver" },
    { value: "kabin", label: "Helkabin med varme" }
];
const drivstoff = ref("el");
const varsler = ref(true);
const sms = ref(false);
</script>

<template>
  <div class="grid gap-8 sm:grid-cols-3">
    <fieldset class="flex flex-col gap-2">
      <legend class="mb-2 text-sm font-medium text-text">
        Utstyr
      </legend>
      <div
        v-for="t in tilbehor"
        :key="t.value"
        class="flex items-center gap-2"
      >
        <Checkbox
          v-model="utstyr"
          :input-id="`ctl-utstyr-${t.value}`"
          :value="t.value"
        />
        <label
          class="text-sm"
          :for="`ctl-utstyr-${t.value}`"
        >{{ t.label }}</label>
      </div>
    </fieldset>
    <fieldset class="flex flex-col gap-2">
      <legend class="mb-2 text-sm font-medium text-text">
        Drivstoff
      </legend>
      <div
        v-for="d in [{ v: 'el', l: 'Elektrisk' }, { v: 'diesel', l: 'Diesel' }, { v: 'gass', l: 'Gass (LPG)' }]"
        :key="d.v"
        class="flex items-center gap-2"
      >
        <RadioButton
          v-model="drivstoff"
          :input-id="`ctl-drivstoff-${d.v}`"
          name="drivstoff"
          :value="d.v"
        />
        <label
          class="text-sm"
          :for="`ctl-drivstoff-${d.v}`"
        >{{ d.l }}</label>
      </div>
    </fieldset>
    <fieldset class="flex flex-col gap-3">
      <legend class="mb-2 text-sm font-medium text-text">
        Varsler
      </legend>
      <div class="flex items-center gap-3">
        <ToggleSwitch
          v-model="varsler"
          input-id="ctl-varsel-epost"
        />
        <label
          class="text-sm"
          for="ctl-varsel-epost"
        >E-post før service forfaller</label>
      </div>
      <div class="flex items-center gap-3">
        <ToggleSwitch
          v-model="sms"
          input-id="ctl-varsel-sms"
        />
        <label
          class="text-sm"
          for="ctl-varsel-sms"
        >SMS når maskinen er klar</label>
      </div>
    </fieldset>
  </div>
</template>
