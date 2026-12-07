<script setup lang="ts">
const tabs = [
    { label: "Oversikt", icon: "pi pi-home" },
    { label: "Maskiner", icon: "pi pi-truck", active: true },
    { label: "Service", icon: "pi pi-wrench" },
    { label: "Meny", icon: "pi pi-bars" }
];
</script>

<template>
  <!-- A still of a phone's last rows and the dock: the live dock is fixed to the screen. -->
  <div class="relative mx-auto h-[250px] w-full max-w-[360px] overflow-hidden rounded-card border border-border bg-canvas">
    <div class="flex flex-col gap-2 p-4">
      <div
        v-for="row in ['Linde H25', 'Genie GS-1932', 'Toyota Traigo 48']"
        :key="row"
        class="rounded-card border border-border bg-paper px-4 py-3 text-sm font-semibold text-text"
      >
        {{ row }}
      </div>
    </div>
    <div class="bottom-bar-surface absolute inset-x-3 bottom-3 flex overflow-hidden rounded-card border">
      <span
        v-for="tab in tabs"
        :key="tab.label"
        class="flex flex-1 items-center justify-center px-1 py-2"
      >
        <span
          class="flex flex-col items-center gap-1 rounded-control px-1.5 py-1.5"
          :class="tab.active ? 'bg-accent-soft text-accent' : 'text-text-3'"
        >
          <i
            aria-hidden="true"
            class="text-2xl leading-none"
            :class="[tab.icon, tab.active ? 'font-bold' : 'font-semibold']"
          />
          <span
            class="text-[11px] leading-none"
            :class="tab.active ? 'font-bold' : 'font-semibold'"
          >{{ tab.label }}</span>
        </span>
      </span>
    </div>
  </div>
</template>
