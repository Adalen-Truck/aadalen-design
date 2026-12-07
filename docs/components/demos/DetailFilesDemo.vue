<script setup lang="ts">
import Button from "openvue/button";

import { DetailEmpty, DetailFileRow, DetailSection, notifyInfo } from "@aadalen/ui";
</script>

<template>
  <div>
    <DetailSection
      count="3"
      title="Dokumenter"
    >
      <DetailFileRow
        download-label="Last ned"
        href="#"
        meta="PDF · 184 kB · 1. nov"
        name="Leieavtale LA-2026-0412.pdf"
      />
      <DetailFileRow
        download-label="Last ned"
        format="xlsx"
        href="#"
        meta="Excel · 36 kB · 28. okt"
        name="Timeliste oktober"
      />
      <DetailFileRow
        download-label="Last ned"
        href="#"
        meta="Bilde · 2,1 MB · 2. des · Lastet opp av Ole Hansen"
        name="Skade gaffelkjede.jpg"
      >
        <template #action>
          <Button
            aria-label="Slett Skade gaffelkjede.jpg"
            icon="pi pi-trash"
            rounded
            severity="secondary"
            size="small"
            variant="text"
            @click="notifyInfo('Bildet er slettet')"
          />
        </template>
      </DetailFileRow>
    </DetailSection>
    <DetailSection title="Sertifikater">
      <DetailEmpty
        icon="pi pi-file"
        text="Ingen sertifikater lastet opp for denne maskinen."
      />
    </DetailSection>
  </div>
</template>
