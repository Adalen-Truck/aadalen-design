<script setup lang="ts">
import Message from "openvue/message";
import RadioButton from "openvue/radiobutton";
import { computed, ref } from "vue";

import { formFieldDescribedBy, formFieldIds } from "@aadalen/ui";

// A group of radio buttons has no single control for a <label for> to name,
// so it takes FormField's ids and draws its own label.
const id = "henting";
const ids = formFieldIds(id);
const hint = "Henting på verkstedet i Moelv er gratis.";

const valgt = ref<string>();
const forsokt = ref(true);
const error = computed(() => (forsokt.value && !valgt.value ? "Velg hvordan maskinen skal komme til verkstedet." : undefined));
const describedBy = computed(() => formFieldDescribedBy(id, { hint, error: error.value }));

const valg = [
    { value: "henter", label: "Ådalen henter maskinen" },
    { value: "kunde", label: "Kunden leverer selv" },
    { value: "stedet", label: "Service på stedet" }
];
</script>

<template>
  <div class="flex flex-col gap-1">
    <span
      :id="ids.label"
      class="text-sm font-medium text-text"
    >Transport til verkstedet</span>
    <div
      :aria-describedby="describedBy"
      :aria-invalid="Boolean(error)"
      :aria-labelledby="ids.label"
      class="flex flex-col gap-2 py-1"
      role="radiogroup"
    >
      <div
        v-for="v in valg"
        :key="v.value"
        class="flex items-center gap-2"
      >
        <RadioButton
          v-model="valgt"
          :input-id="`${id}-${v.value}`"
          :invalid="Boolean(error)"
          name="henting"
          :value="v.value"
        />
        <label
          class="text-sm text-text"
          :for="`${id}-${v.value}`"
        >{{ v.label }}</label>
      </div>
    </div>
    <small
      :id="ids.hint"
      class="text-xs text-text-2"
    >{{ hint }}</small>
    <Message
      v-if="error"
      :id="ids.error"
      severity="error"
      size="small"
      variant="simple"
    >
      {{ error }}
    </Message>
  </div>
</template>
