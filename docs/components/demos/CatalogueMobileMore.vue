<script setup lang="ts">
const rows = [
    { label: "Leieavtaler", icon: "pi pi-file" },
    { label: "Inn/ut-tavle", icon: "pi pi-arrow-right-arrow-left" }
];
</script>

<template>
  <!-- A still of More, open over the page: the live one slides up from the bottom. -->
  <div class="relative mx-auto h-[350px] w-full max-w-[360px] overflow-hidden rounded-card border border-border bg-canvas">
    <div class="absolute inset-0 bg-ink/40" />
    <div class="absolute inset-x-0 top-5 bottom-0 flex flex-col rounded-t-sheet bg-paper px-4">
      <span class="mx-auto mt-[11px] mb-1 h-[5px] w-10 rounded-full bg-border" />
      <div class="flex items-center justify-between pb-2">
        <p class="font-display text-h3 text-text">
          Meny
        </p>
        <i
          aria-hidden="true"
          class="pi pi-times text-sm text-text-3"
        />
      </div>
      <div class="mb-3 flex items-center gap-3 rounded-card border border-border-2 bg-paper p-3">
        <span class="flex size-10 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-ink font-semibold text-white">I</span>
        <div class="min-w-0 flex-1">
          <p class="font-display text-[15px] font-semibold text-text">
            Ingrid Haugen
          </p>
          <p class="text-[13px] text-text-3">
            ingrid.haugen@aadalen.no
          </p>
        </div>
        <i
          aria-hidden="true"
          class="pi pi-chevron-right text-text-3"
        />
      </div>
      <p class="mb-2 px-1 text-[11.5px] font-bold uppercase tracking-wide text-text-3">
        Utleie
      </p>
      <div class="overflow-hidden rounded-card border border-border-2 bg-paper">
        <div
          v-for="row in rows"
          :key="row.label"
          class="flex items-center gap-3 border-b border-border-2 px-4 py-2.5 last:border-b-0"
        >
          <span class="flex size-8 items-center justify-center rounded-control bg-accent-soft text-accent">
            <i
              aria-hidden="true"
              :class="row.icon"
            />
          </span>
          <span class="flex-1 text-[15px] font-semibold text-text">{{ row.label }}</span>
          <i
            aria-hidden="true"
            class="pi pi-chevron-right text-sm text-text-3"
          />
        </div>
      </div>
      <div class="mt-3 flex items-center gap-3 rounded-card border border-border-2 bg-paper px-4 py-2.5">
        <span class="flex size-8 items-center justify-center rounded-control bg-status-danger-bg text-status-danger-fg">
          <i
            aria-hidden="true"
            class="pi pi-sign-out"
          />
        </span>
        <span class="text-[15px] font-semibold text-status-danger-fg">Logg ut</span>
      </div>
    </div>
  </div>
</template>
