<script setup lang="ts">
import Badge from "openvue/badge";
import Button from "openvue/button";
import OverlayBadge from "openvue/overlaybadge";
</script>

<template>
  <div class="flex flex-wrap items-center gap-8">
    <div class="flex items-center gap-2 text-text">
      <span>Åpne avvik</span>
      <Badge
        severity="secondary"
        value="3"
      />
    </div>
    <div class="flex items-center gap-2 text-text">
      <span>Forfalt kontroll</span>
      <Badge
        severity="danger"
        value="2"
      />
    </div>
    <OverlayBadge
      severity="danger"
      value="4"
    >
      <Button
        aria-label="Varsler, 4 nye"
        icon="pi pi-bell"
        rounded
        severity="secondary"
        variant="text"
      />
    </OverlayBadge>
  </div>
</template>
