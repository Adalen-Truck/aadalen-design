<script setup lang="ts">
import { useIsMobile } from "@aadalen/ui";

// Script: the same 760px line as the `mobile:` variant, as a ref.
const isMobile = useIsMobile();
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2">
    <!-- Styles: the variant, at 760px or less. -->
    <div class="rounded-card border border-border bg-paper p-4 mobile:border-accent mobile:bg-accent-soft">
      <p class="text-xs font-semibold uppercase tracking-wider text-text-3">
        Styled by width
      </p>
      <p class="mt-1 text-base font-semibold text-text">
        <span class="mobile:hidden">Over 760 px: skrivebord og nettbrett</span>
        <span class="hidden mobile:inline">760 px eller smalere: telefon</span>
      </p>
    </div>
    <div class="rounded-card border border-border bg-paper p-4">
      <p class="text-xs font-semibold uppercase tracking-wider text-text-3">
        Read by the script
      </p>
      <p class="mt-1 text-base font-semibold text-text">
        {{ isMobile ? "Telefon" : "Ikke telefon" }}
      </p>
    </div>
  </div>
</template>
