<script setup lang="ts">
import Tab from "openvue/tab";
import TabList from "openvue/tablist";
import TabPanel from "openvue/tabpanel";
import TabPanels from "openvue/tabpanels";
import Tabs from "openvue/tabs";
</script>

<template>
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
      <Tab value="leie">
        Leiehistorikk
      </Tab>
    </TabList>
    <TabPanels>
      <TabPanel value="oversikt">
        <p class="text-text-2">
          Linde H25 · 2 500 kg · levert 2021, 4 312 driftstimer.
        </p>
      </TabPanel>
      <TabPanel value="service">
        <p class="text-text-2">
          Neste periodiske service: 14. januar 2027. Siste: 3 900 timer, utført av Anders Haugen.
        </p>
      </TabPanel>
      <TabPanel value="dokumenter">
        <p class="text-text-2">
          Samsvarserklæring, brukermanual og sakkyndig kontroll 2026.
        </p>
      </TabPanel>
      <TabPanel value="leie">
        <p class="text-text-2">
          Bygg & Anlegg AS siden 1. mars 2025.
        </p>
      </TabPanel>
    </TabPanels>
  </Tabs>
</template>
