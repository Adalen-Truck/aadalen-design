<script setup lang="ts">
const items = [
    { title: "Tilbud akseptert", text: "Bygg & Anlegg AS aksepterte tilbudet på Linde H25.", time: "5 min", read: false },
    { title: "Kontroll forfaller", text: "Årskontrollen av Genie GS-1932 forfaller om 14 dager.", time: "2 t", read: false },
    { title: "Serviceordre fullført", text: "SO-24117 er ferdig og fakturert.", time: "i går", read: true }
];
</script>

<template>
  <!-- A still of the bell, open: the live list floats over the page. -->
  <div class="flex flex-col items-end gap-2">
    <span class="relative">
      <span class="nav-chip nav-chip-icon"><i
        aria-hidden="true"
        class="pi pi-bell text-[14px] text-text-2"
      /></span>
      <span class="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-status-danger-fg text-[10px] font-semibold text-white">2</span>
    </span>
    <div class="w-80 rounded-card border border-border bg-paper p-3 shadow-hero">
      <div class="flex items-center justify-between">
        <span class="text-xs font-semibold uppercase text-text-2">Varsler</span>
        <span class="text-xs font-medium text-accent">Merk alle som lest</span>
      </div>
      <div class="mt-3 grid gap-2">
        <div
          v-for="item in items"
          :key="item.title"
          class="flex items-start justify-between gap-3 rounded-control p-3"
          :class="item.read ? 'bg-paper' : 'bg-sunken'"
        >
          <div class="flex items-start gap-2">
            <span
              class="mt-1.5 size-2 shrink-0 rounded-full"
              :class="item.read ? '' : 'bg-accent'"
            />
            <div>
              <p
                class="text-sm text-text"
                :class="item.read ? 'font-medium' : 'font-semibold'"
              >
                {{ item.title }}
              </p>
              <p class="text-xs text-text-2">
                {{ item.text }}
              </p>
            </div>
          </div>
          <span class="shrink-0 text-xs text-text-3">{{ item.time }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
