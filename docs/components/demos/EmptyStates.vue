<script setup lang="ts">
import { EmptyState } from "@aadalen/ui";
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <EmptyState
      action-icon="pi pi-plus"
      action-label="Legg inn maskin"
      description="Maskinene dere leier eller eier hos Ådalen kommer her, med service og dokumenter."
      framed
      icon="pi pi-truck"
      title="Ingen maskiner ennå"
    />
    <EmptyState
      action-icon="pi pi-refresh"
      action-label="Prøv igjen"
      description="Listen kunne ikke hentes. Sjekk nettforbindelsen og prøv igjen."
      framed
      title="Noe gikk galt"
      tone="error"
    />
    <div class="md:col-span-2">
      <EmptyState
        action-label="Fjern søket"
        title="Ingen maskiner passer «Linde H25»"
        variant="quiet"
      />
    </div>
  </div>
</template>
