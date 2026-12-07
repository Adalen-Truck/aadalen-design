<script setup lang="ts">
import Button from "openvue/button";

import { DetailActionRow, DetailSection } from "@aadalen/ui";
</script>

<template>
  <div>
    <DetailSection
      count="2"
      title="Kontaktpersoner"
    >
      <template #actions>
        <Button
          icon="pi pi-plus"
          label="Legg til"
          size="small"
          variant="text"
        />
      </template>
      <DetailActionRow
        icon="pi pi-user"
        label="Driftsleder"
        value="Per Moen"
      />
      <DetailActionRow
        icon="pi pi-user"
        label="Innkjøp"
        value="Ingrid Aune"
      />
    </DetailSection>
  </div>
</template>
