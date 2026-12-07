<script setup lang="ts">
// A still of the ink menu: a section heading, the current page, counts, and a
// closed group holding nothing current.
const sections = [
    { heading: "", items: [{ label: "Oversikt", icon: "pi pi-home" }] },
    {
        heading: "Utleie",
        items: [
            { label: "Maskiner", icon: "pi pi-truck", active: true },
            { label: "Leieavtaler", icon: "pi pi-file", badge: 3 },
            { label: "Inn/ut-tavle", icon: "pi pi-arrow-right-arrow-left" }
        ]
    },
    { heading: "Service", items: [{ label: "Serviceordrer", icon: "pi pi-wrench", badge: 12 }, { label: "Register", icon: "pi pi-database", group: true }] }
];
</script>

<template>
  <div class="flex justify-center">
    <div class="relative w-64 shrink-0 overflow-hidden rounded-card bg-ink p-4">
      <div
        v-for="section in sections"
        :key="section.heading"
        :class="section.heading ? 'mt-4' : ''"
      >
        <p
          v-if="section.heading"
          class="mb-1 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60"
        >
          {{ section.heading }}
        </p>
        <div
          v-for="item in section.items"
          :key="item.label"
          class="relative mb-1 flex items-center gap-3 rounded-control px-3 py-2 text-sm font-medium"
          :class="item.active ? 'nav-ink-active text-white' : 'text-white/70'"
        >
          <span
            v-if="item.active"
            class="absolute -left-4 top-1.5 bottom-1.5 w-[3px] rounded-full bg-paper"
          />
          <i
            aria-hidden="true"
            class="text-[18px]"
            :class="[item.icon, item.active ? 'text-white' : 'text-white/60']"
          />
          <span class="flex-1">{{ item.label }}</span>
          <span
            v-if="item.badge"
            class="min-w-5 rounded-full bg-white/10 px-1.5 py-px text-center text-[11px] font-semibold text-white/80"
          >{{ item.badge }}</span>
          <i
            v-if="item.group"
            aria-hidden="true"
            class="pi pi-chevron-down -rotate-90 text-[12px] text-white/50"
          />
        </div>
      </div>
    </div>
  </div>
</template>
