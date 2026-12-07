<script setup lang="ts">
import { computed, ref } from "vue";

import { CompactSearch, HighlightText, ListRowCard, ListRowGroup, ListRowItem, matchesSearch } from "@aadalen/ui";

const machines = [
    { id: "2041", number: "UT-2041", model: "Linde H25T", meta: "Heggstadmoen 12, Heimdal" },
    { id: "2107", number: "UT-2107", model: "Genie GS-1932", meta: "Heggstadmoen 12, Heimdal" },
    { id: "2115", number: "UT-2115", model: "Genie GS-2632", meta: "Brattørkaia 15, Trondheim" }
];

const search = ref("");
const expanded = ref(false);
const shown = computed(() => machines.filter(m => matchesSearch([m.number, m.model, m.meta], search.value)));
</script>

<template>
  <div class="grid min-h-[22rem] content-start gap-3 bg-canvas p-4">
    <!-- While the search is open it takes the row, and the title steps aside for it. -->
    <div class="flex h-10 items-center gap-3">
      <h3
        class="min-w-0 flex-1 truncate text-2xl font-bold text-text"
        :class="expanded ? 'sr-only' : ''"
      >
        Mine maskiner
      </h3>
      <CompactSearch
        v-model="search"
        v-model:expanded="expanded"
        placeholder="Søk i maskinene dine"
        search-label="Søk"
      />
    </div>
    <ListRowGroup label="Mine maskiner">
      <ListRowItem
        v-for="m in shown"
        :key="m.id"
      >
        <ListRowCard
          :meta="m.meta"
          :reference="m.number"
          :to="`/mine-maskiner/${m.id}`"
        >
          <template #title>
            <HighlightText
              :query="search"
              :text="m.model"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
  </div>
</template>
