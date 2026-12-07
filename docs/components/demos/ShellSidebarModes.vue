<script setup lang="ts">
import { SidebarMenu, type SidebarMenuItem } from "@aadalen/ui";

const menu: SidebarMenuItem[] = [
    { label: "Oversikt", route: "/demo/oversikt", icon: "pi pi-home" },
    { label: "Utleie", separator: true },
    { label: "Maskiner", route: "/demo/maskiner", icon: "pi pi-truck" },
    { label: "Leieavtaler", route: "/demo/leieavtaler", icon: "pi pi-file", badge: 3 },
    { label: "Service", separator: true },
    { label: "Serviceordrer", route: "/demo/serviceordrer", icon: "pi pi-wrench", badge: 12 },
    { label: "Kontroller", route: "/demo/kontroller", icon: "pi pi-check-square", badge: 0 },
    {
        label: "Register",
        icon: "pi pi-database",
        children: [
            { label: "Kunder", route: "/demo/kunder", icon: "pi pi-building" },
            { label: "Lokasjoner", route: "/demo/lokasjoner", icon: "pi pi-map-marker" }
        ]
    }
];

// AppShellLayout paints the sidebar's ground for each mode; here it is drawn by hand.
const modes = [
    { mode: "ink", label: "Ink, in every Ådalen app", ground: "bg-ink" },
    { mode: "white", label: "White", ground: "bg-paper border border-border" }
] as const;
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <div
      v-for="item in modes"
      :key="item.mode"
    >
      <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-text-3">
        {{ item.label }}
      </p>
      <div
        class="flex overflow-hidden rounded-card"
        :class="item.ground"
      >
        <SidebarMenu
          active-match="path"
          :menu-items="menu"
          :mode="item.mode"
        />
      </div>
    </div>
  </div>
</template>
