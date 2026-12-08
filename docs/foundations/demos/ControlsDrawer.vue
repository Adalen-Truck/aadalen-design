<script setup lang="ts">
import Button from "openvue/button";
import Drawer from "openvue/drawer";
import { ref } from "vue";

const synlig = ref(false);
</script>

<template>
  <Button
    icon="pi pi-wrench"
    label="Se servicejobben"
    severity="secondary"
    variant="outlined"
    @click="synlig = true"
  />
  <Drawer
    v-model:visible="synlig"
    block-scroll
    class="w-full md:w-[28rem]"
    header="Ordre 40213"
    position="right"
  >
    <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
      <dt class="text-text-3">
        Maskin
      </dt>
      <dd class="text-text">
        Linde H25
      </dd>
      <dt class="text-text-3">
        Kunde
      </dt>
      <dd class="text-text">
        Bygg & Anlegg AS
      </dd>
      <dt class="text-text-3">
        Arbeid
      </dt>
      <dd class="text-text">
        Årlig kontroll og bytte av hydraulikkslange
      </dd>
      <dt class="text-text-3">
        Tekniker
      </dt>
      <dd class="text-text">
        Ola Nordmann
      </dd>
    </dl>
  </Drawer>
</template>
