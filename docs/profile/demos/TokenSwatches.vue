<script setup lang="ts">
/** A group of the kit's semantic colours: each patch is the live token from theme.css. */
import { useTokenHex } from "./useTokenHex";

const props = defineProps<{
    /** `name` is the token without `--color-` (`accent`, `text-2` …). */
    tokens: { name: string; use: string; edge?: boolean }[]
}>();

const hex = useTokenHex(() => props.tokens.map(token => token.name));
</script>

<template>
  <div class="not-doc grid grid-cols-[repeat(auto-fill,minmax(12.5rem,1fr))] gap-3">
    <Swatch
      v-for="token in tokens"
      :key="token.name"
      :color="`var(--color-${token.name})`"
      :edge="token.edge"
      :name="token.name"
      :use="token.use"
      :value="hex[token.name]"
    />
  </div>
</template>
