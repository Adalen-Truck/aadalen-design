<script setup lang="ts">
import logo from "../../../logo/aadalen-pille.svg";

const menu = [
    { heading: "Utleie", items: [{ label: "Maskiner", icon: "pi pi-truck", active: true }, { label: "Leieavtaler", icon: "pi pi-file", badge: 3 }] },
    { heading: "Service", items: [{ label: "Serviceordrer", icon: "pi pi-wrench", badge: 12 }, { label: "Kontroller", icon: "pi pi-check-square" }] }
];
const rows = [
    { ref: "0412", title: "Linde H25", meta: "Bygg & Anlegg AS, Lillestrøm" },
    { ref: "0388", title: "Genie GS-1932", meta: "Veidekke Logistikk, Vestby" }
];
</script>

<template>
  <!-- A still of the frame: the live one fills the window. -->
  <div class="flex h-[300px] overflow-hidden rounded-card border border-border bg-canvas">
    <div class="flex w-52 shrink-0 flex-col bg-ink p-3">
      <div class="mb-4 flex items-center gap-2 px-1 pt-1">
        <img
          alt=""
          class="h-7 w-auto"
          :src="logo"
        >
        <span class="font-display text-sm font-semibold text-white/85">Utleiepark</span>
      </div>
      <div
        v-for="section in menu"
        :key="section.heading"
        class="mb-3"
      >
        <p class="mb-1 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
          {{ section.heading }}
        </p>
        <div
          v-for="item in section.items"
          :key="item.label"
          class="flex items-center gap-2 rounded-control px-2 py-1.5 text-xs font-medium"
          :class="item.active ? 'nav-ink-active text-white' : 'text-white/70'"
        >
          <i
            aria-hidden="true"
            :class="[item.icon, item.active ? 'text-white' : 'text-white/60']"
          />
          <span class="flex-1">{{ item.label }}</span>
          <span
            v-if="item.badge"
            class="rounded-full bg-white/10 px-1.5 text-[10px] font-semibold text-white/80"
          >{{ item.badge }}</span>
        </div>
      </div>
    </div>
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-paper px-4">
        <span class="flex items-center gap-2 truncate text-xs text-text-3">
          Maskiner
          <i
            aria-hidden="true"
            class="pi pi-chevron-right text-[10px] opacity-50"
          />
          <span class="font-medium text-text">Alle maskiner</span>
        </span>
        <span class="flex items-center gap-2">
          <span class="nav-chip nav-chip-icon"><i
            aria-hidden="true"
            class="pi pi-bell text-[13px] text-text-2"
          /></span>
          <span class="nav-chip">
            <span class="-ml-1.5 flex size-6 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-ink text-[10px] font-semibold text-white">I</span>
            Ingrid Haugen
          </span>
        </span>
      </div>
      <div class="flex flex-col gap-3 p-5">
        <p class="font-display text-h2 text-text">
          Maskiner
        </p>
        <div
          v-for="row in rows"
          :key="row.ref"
          class="rounded-card border border-border bg-paper px-4 py-3"
        >
          <p class="font-mono text-xs text-accent">
            {{ row.ref }}
          </p>
          <p class="text-sm font-semibold text-text">
            {{ row.title }}
          </p>
          <p class="text-xs text-text-2">
            {{ row.meta }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
