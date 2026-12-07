<template>
  <!-- A still of the person's menu, open: the live one floats over the page. -->
  <div class="flex flex-col items-end gap-2">
    <span class="nav-chip">
      <span class="-ml-1.5 flex size-6 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-ink text-[10px] font-semibold text-white">I</span>
      Ingrid Haugen
      <i
        aria-hidden="true"
        class="pi pi-chevron-down text-[10px] text-text-3"
      />
    </span>
    <div class="w-64 overflow-hidden rounded-card border border-border bg-paper py-1 shadow-hero">
      <div class="mb-1 flex items-center gap-3 border-b border-border px-3 pt-2 pb-3">
        <span class="flex size-9 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-ink text-sm font-semibold text-white">I</span>
        <div class="min-w-0">
          <p class="truncate text-sm font-semibold text-text">
            Ingrid Haugen
          </p>
          <p class="truncate text-xs text-text-3">
            ingrid.haugen@aadalen.no
          </p>
        </div>
      </div>
      <p class="flex items-center gap-2.5 px-3 py-2 text-sm text-text">
        <i
          aria-hidden="true"
          class="pi pi-user text-text-3"
        />Min profil
      </p>
      <p class="flex items-center gap-2.5 px-3 py-2 text-sm text-text">
        <i
          aria-hidden="true"
          class="pi pi-cog text-text-3"
        />Innstillinger
      </p>
      <div class="my-1 border-t border-border" />
      <p class="flex items-center gap-2.5 px-3 py-2 text-sm text-status-danger-fg">
        <i
          aria-hidden="true"
          class="pi pi-sign-out"
        />Logg ut
      </p>
    </div>
  </div>
</template>
