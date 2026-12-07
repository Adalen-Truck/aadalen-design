<script setup lang="ts">
/**
 * The apps' colours in one look: the portal's petrol for actions, the dulled
 * red for an error, and the brand red left to the logo (theme.css, CLAUDE.md
 * «Red is the logo»).
 */
import pill from "../../../logo/aadalen-pille.svg";
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-3">
    <div class="flex flex-col gap-3 rounded-card border border-border bg-paper p-4">
      <div class="flex h-12 items-center gap-2">
        <span class="rounded-control bg-accent px-4 py-2 text-sm font-semibold text-white">Lagre</span>
        <span class="rounded-control bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-ink">Til service</span>
      </div>
      <span class="text-sm text-text"><strong class="font-semibold">Actions: the portal's petrol.</strong> Lighter than the manual's petrol, which is near black on a small button.</span>
    </div>
    <div class="flex flex-col gap-3 rounded-card border border-border bg-paper p-4">
      <div class="flex h-12 items-center">
        <span class="inline-flex items-center gap-2 rounded-control bg-status-danger-bg px-3 py-1.5 text-sm font-semibold text-status-danger-fg">
          <i
            aria-hidden="true"
            class="pi pi-times-circle"
          />
          Betalingen ble avvist
        </span>
      </div>
      <span class="text-sm text-text"><strong class="font-semibold">An error: a dulled red.</strong> So that it never reads as the logo.</span>
    </div>
    <div class="flex flex-col gap-3 rounded-card border border-border bg-paper p-4">
      <div class="flex h-12 items-center">
        <img
          alt="Ådalen"
          class="h-8 w-auto"
          :src="pill"
        >
      </div>
      <span class="text-sm text-text"><strong class="font-semibold">The brand red: the logo only.</strong> Never a button, a link or a status.</span>
    </div>
  </div>
</template>
