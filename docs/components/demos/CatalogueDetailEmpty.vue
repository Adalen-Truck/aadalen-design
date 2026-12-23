<script setup lang="ts">
import Button from "openvue/button";
import { DetailEmpty, DetailSection } from "@aadalen/ui";
</script>

<template>
  <div>
    <DetailSection title="Sertifikater">
      <DetailEmpty
        hint="CE-sertifikat, EU-kontroll og andre papirer på maskinen."
        icon="pi pi-file"
        text="Ingen sertifikater ennå"
      >
        <template #action>
          <Button
            icon="pi pi-upload"
            label="Last opp"
            size="small"
            variant="text"
          />
        </template>
      </DetailEmpty>
    </DetailSection>
  </div>
</template>
