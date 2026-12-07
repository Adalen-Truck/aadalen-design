<script setup lang="ts">
import IconField from "openvue/iconfield";
import InputIcon from "openvue/inputicon";
import InputText from "openvue/inputtext";

import { HighlightText, ListRowCard, ListRowGroup, ListRowItem } from "@aadalen/ui";

const query = "genie orkanger";
</script>

<template>
  <div class="grid gap-3">
    <IconField>
      <InputIcon class="pi pi-search" />
      <InputText
        aria-label="Søk i maskiner"
        class="w-full"
        :model-value="query"
        readonly
      />
    </IconField>
    <ListRowGroup label="Maskiner">
      <ListRowItem>
        <ListRowCard to="/utleie/maskiner/2107">
          <template #eyebrow>
            UT-2107
          </template>
          <template #title>
            <HighlightText
              :query="query"
              text="Genie GS-1932"
            />
          </template>
          <template #meta>
            <HighlightText
              :query="query"
              text="Trøndelag Elektro AS · Orkanger"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
  </div>
</template>
