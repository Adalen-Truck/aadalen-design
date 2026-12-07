<script setup lang="ts">
const trail = ["Maskiner", "Linde H25 · 0412"];
</script>

<template>
  <!-- A still of the top bar's trail at two widths: the live one sits in the app's top bar. -->
  <div class="flex flex-col gap-4">
    <div>
      <p class="mb-1.5 text-xs font-semibold uppercase tracking-wider text-text-3">
        Full width
      </p>
      <div class="flex h-14 items-center rounded-card border border-border bg-paper px-5">
        <ol class="flex min-w-0 items-center gap-2 whitespace-nowrap text-[13.5px] text-text-3">
          <li
            v-for="crumb in trail"
            :key="crumb"
            class="flex items-center gap-2"
          >
            <span>{{ crumb }}</span>
            <i
              aria-hidden="true"
              class="pi pi-chevron-right text-[12px] opacity-50"
            />
          </li>
          <li class="truncate font-medium text-text">
            Servicehistorikk
          </li>
        </ol>
      </div>
    </div>
    <div>
      <p class="mb-1.5 text-xs font-semibold uppercase tracking-wider text-text-3">
        Narrower than 1100 px
      </p>
      <div class="flex h-14 w-80 max-w-full items-center rounded-card border border-border bg-paper px-5">
        <span class="text-[13.5px] text-text-3">‹ Linde H25 · 0412</span>
      </div>
    </div>
  </div>
</template>
