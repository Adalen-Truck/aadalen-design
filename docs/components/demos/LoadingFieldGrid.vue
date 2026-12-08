<script setup lang="ts">
import { FieldGridSkeleton } from "@aadalen/ui";
</script>

<template>
  <div class="grid gap-6">
    <!-- A machine's facts in a dialog, two columns. -->
    <FieldGridSkeleton
      :columns="2"
      :fields="6"
    />
    <!-- A form with its fields still to fill. -->
    <FieldGridSkeleton
      :columns="2"
      :fields="4"
      variant="inputs"
    />
  </div>
</template>
