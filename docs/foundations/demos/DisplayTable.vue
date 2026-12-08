<script setup lang="ts">
import Column from "openvue/column";
import DataTable from "openvue/datatable";

const LINJER = [
    { id: "l1", varenr: "LIN-7919040", tekst: "Hydraulikkslange 1/2\" × 1,2 m", antall: 2, pris: 1240 },
    { id: "l2", varenr: "LIN-0009831", tekst: "Hydraulikkolje HLP 46, 20 l", antall: 1, pris: 1890 },
    { id: "l3", varenr: "ARB", tekst: "Arbeid, tekniker", antall: 3.5, pris: 1150 },
    { id: "l4", varenr: "KJ", tekst: "Kjøring, Moelv", antall: 1, pris: 650 }
];

const kroner = new Intl.NumberFormat("nb-NO", { style: "currency", currency: "NOK" });
</script>

<template>
  <DataTable
    data-key="id"
    size="small"
    :value="LINJER"
  >
    <Column
      field="varenr"
      header="Varenr."
    >
      <template #body="{ data }">
        <span class="font-mono">{{ data.varenr }}</span>
      </template>
    </Column>
    <Column
      field="tekst"
      header="Beskrivelse"
    />
    <Column
      body-class="text-right tabular-nums"
      field="antall"
      header="Antall"
      header-class="[&>div]:justify-end"
    >
      <template #body="{ data }">
        {{ data.antall.toLocaleString("nb-NO") }}
      </template>
    </Column>
    <Column
      body-class="text-right tabular-nums"
      field="pris"
      header="Pris"
      header-class="[&>div]:justify-end"
    >
      <template #body="{ data }">
        {{ kroner.format(data.pris) }}
      </template>
    </Column>
  </DataTable>
</template>
