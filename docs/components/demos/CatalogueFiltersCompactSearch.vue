<script setup lang="ts">
import { CompactSearch } from "@aadalen/ui";
</script>

<template>
  <!-- Closed, then open with a term in force. -->
  <div class="grid max-w-[24rem] gap-4">
    <div class="flex h-10 items-center gap-3">
      <span class="min-w-0 flex-1 truncate text-2xl font-bold text-text">Mine maskiner</span>
      <CompactSearch
        model-value=""
        search-label="Søk"
      />
    </div>
    <div class="flex h-10 items-center gap-3">
      <CompactSearch
        expanded
        model-value="genie"
        search-label="Søk"
      />
    </div>
  </div>
</template>
