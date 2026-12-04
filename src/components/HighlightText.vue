<script setup lang="ts">
import { computed } from "vue";

import { highlightSegments } from "../search";

/** `text` with each word of the search `query` marked, as the search matched it. */
const props = defineProps<{
    text: string
    query?: string
    highlightClass?: string
}>();

const segments = computed(() => highlightSegments(props.text, props.query));

const cls = computed(() => props.highlightClass ?? "bg-status-warn-bg text-status-warn-fg rounded-sm");
</script>

<template>
  <span>
    <template
      v-for="(seg, i) in segments"
      :key="i"
    >
      <mark
        v-if="seg.match"
        :class="cls"
      >{{ seg.text }}</mark>
      <template v-else>{{ seg.text }}</template>
    </template>
  </span>
</template>
