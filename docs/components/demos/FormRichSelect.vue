<script setup lang="ts">
import { ref } from "vue";

import { RichSelect, type RichSelectOption } from "@aadalen/ui";

import symbol from "../../../logo/aadalen-symbol.png";

const companies: RichSelectOption[] = [
    { value: "ab", label: "A. Ådalen AB", description: "Org: 559123456 · 3 ansatte", initials: "A." },
    { value: "truck", label: "Ådalen Truck AS", description: "Org: 988509795 · 19 ansatte", image: symbol },
    { value: "utleie", label: "Ådalen Utleie AS", description: "Org: 930457361 · 10 ansatte", image: symbol },
    { value: "liso", label: "Lisø Eiendom AS", description: "Org: 912345678 · 0 ansatte", initials: "Lø" }
];

const company = ref<string | null>("truck");
const managing = ref(false);
</script>

<template>
  <div class="flex min-h-[22rem] flex-col items-start gap-3 bg-canvas p-4">
    <RichSelect
      v-model="company"
      class="max-w-64"
      label="Bedrift"
      :options="companies"
    >
      <template #header>
        Dine bedrifter
      </template>
      <template #footer>
        <!-- An app's link (RouterLink) or button, with the kit's action look. -->
        <button
          class="rich-select-action"
          type="button"
          @click="managing = true"
        >
          <i
            aria-hidden="true"
            class="pi pi-globe text-text-3"
          />
          Administrer alle bedrifter
        </button>
      </template>
    </RichSelect>
    <p class="text-meta text-text-3">
      {{ managing ? "«Administrer alle bedrifter» opens the companies page." : `Chosen: ${companies.find(option => option.value === company)?.label}` }}
    </p>
  </div>
</template>
