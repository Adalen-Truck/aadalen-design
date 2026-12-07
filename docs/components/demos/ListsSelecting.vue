<script setup lang="ts">
import Button from "openvue/button";
import { computed, ref } from "vue";

import { ListRowCard, ListRowFigure, ListRowGroup, ListRowItem, ListRowThumb, notifySuccess } from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
import scissorLift from "./ListsScissorLift.svg";

const rented = [
    { id: "2041", number: "UT-2041", model: "Linde H25T", meta: "Heggstadmoen 12, Heimdal", since: "02.09.2026", photo: forklift },
    { id: "2107", number: "UT-2107", model: "Genie GS-1932", meta: "Heggstadmoen 12, Heimdal", since: "18.10.2026", photo: scissorLift },
    { id: "2115", number: "UT-2115", model: "Genie GS-2632", meta: "Brattørkaia 15, Trondheim", since: "18.10.2026", photo: scissorLift }
];

const selecting = ref(false);
const selected = ref(new Set<string>(["2107"]));
const count = computed(() => selected.value.size);

function toggle (id: string): void {
    const next = new Set(selected.value);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    selected.value = next;
}

function orderPickup (): void {
    notifySuccess(`Henting bestilt for ${count.value} maskiner.`);
    selecting.value = false;
    selected.value = new Set();
}
</script>

<template>
  <div class="grid gap-3">
    <div class="flex min-h-10 flex-wrap items-center justify-between gap-3">
      <span class="text-sm text-text-2">{{ selecting ? `${count} valgt` : `${rented.length} maskiner på leie` }}</span>
      <div class="flex gap-2">
        <Button
          v-if="selecting"
          :disabled="count === 0"
          label="Bestill henting"
          size="small"
          @click="orderPickup"
        />
        <Button
          :label="selecting ? 'Avbryt' : 'Velg'"
          severity="secondary"
          size="small"
          variant="outlined"
          @click="selecting = !selecting"
        />
      </div>
    </div>
    <ListRowGroup label="Maskiner på leie">
      <ListRowItem
        v-for="m in rented"
        :key="m.id"
      >
        <ListRowCard
          :meta="m.meta"
          :reference="m.number"
          :selected="selected.has(m.id)"
          :selecting="selecting"
          :title="m.model"
          :to="`/mine-maskiner/${m.id}`"
          @toggle="toggle(m.id)"
        >
          <template #lead>
            <ListRowThumb :src="m.photo" />
          </template>
          <template #figures>
            <ListRowFigure
              label="Leid siden"
              :value="m.since"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
  </div>
</template>
