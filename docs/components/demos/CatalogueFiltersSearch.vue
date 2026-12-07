<script setup lang="ts">
import { HighlightText, matchesSearch } from "@aadalen/ui";

const query = "bygg orkanger";
const rows = [
    { number: "AO-3129", text: "Bygg & Anlegg AS · Orkanger" },
    { number: "AO-31330", text: "Bygg & Anlegg AS · Heimdal" },
    { number: "AO-31361", text: "Trøndelag Elektro AS · Orkanger" }
];
</script>

<template>
  <!-- Both words must turn up in the row: only the first matches. -->
  <div class="grid gap-2 text-sm">
    <span class="text-text-2">Søk: <strong class="text-text">«{{ query }}»</strong></span>
    <div
      v-for="row in rows"
      :key="row.number"
      class="flex items-center gap-3 rounded-control border border-border bg-paper px-3 py-2"
      :class="matchesSearch([row.number, row.text], query) ? 'text-text' : 'text-text-3'"
    >
      <i
        aria-hidden="true"
        class="pi text-xs"
        :class="matchesSearch([row.number, row.text], query) ? 'pi-check text-status-ok-fg' : 'pi-times'"
      />
      <span class="font-mono text-[13px]">{{ row.number }}</span>
      <HighlightText
        :query="query"
        :text="row.text"
      />
    </div>
  </div>
</template>
