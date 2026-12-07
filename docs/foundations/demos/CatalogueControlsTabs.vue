<script setup lang="ts">
import Tab from "openvue/tab";
import TabList from "openvue/tablist";
import Tabs from "openvue/tabs";
</script>

<template>
  <div class="rounded-card bg-paper p-5">
    <Tabs value="service">
      <TabList>
        <Tab value="oversikt">
          Oversikt
        </Tab>
        <Tab value="service">
          Service
        </Tab>
        <Tab value="dokumenter">
          Dokumenter
        </Tab>
      </TabList>
    </Tabs>
    <p class="pt-4 text-text-2">
      Neste periodiske service: 14. januar 2027.
    </p>
  </div>
</template>
