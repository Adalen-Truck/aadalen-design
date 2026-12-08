<script setup lang="ts">
import Button from "openvue/button";
import Popover from "openvue/popover";
import { ref } from "vue";

const popover = ref<InstanceType<typeof Popover>>();
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="font-medium text-text">Linde H25</span>
    <Button
      aria-haspopup="dialog"
      aria-label="Om maskinen"
      icon="pi pi-info-circle"
      severity="secondary"
      size="small"
      variant="text"
      @click="popover?.toggle($event)"
    />
  </div>
  <Popover ref="popover">
    <div class="flex w-64 flex-col gap-2 text-sm">
      <p class="font-semibold text-text">
        Linde H25
      </p>
      <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt class="text-text-3">
          Serienummer
        </dt>
        <dd class="font-mono text-text">
          H2X391E01234
        </dd>
        <dt class="text-text-3">
          Løftekapasitet
        </dt>
        <dd class="text-text tabular-nums">
          2 500 kg
        </dd>
        <dt class="text-text-3">
          Driftstimer
        </dt>
        <dd class="text-text tabular-nums">
          4 312
        </dd>
      </dl>
    </div>
  </Popover>
</template>
