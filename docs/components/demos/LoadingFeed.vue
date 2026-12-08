<script setup lang="ts">
import { TextSkeleton } from "@aadalen/ui";
</script>

<template>
  <div class="grid gap-6 text-sm">
    <!-- An activity feed: who did what, and when. -->
    <TextSkeleton
      :items="3"
      lead="avatar"
      :lines="2"
    />
    <!-- A note on a record. -->
    <TextSkeleton :lines="3" />
  </div>
</template>
