<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

import { useIsMobile } from "@aadalen/ui";

/** The kit's own answer, the one its components use. */
const isMobile = useIsMobile();

const width = ref<number>();
function measure (): void {
    width.value = window.innerWidth;
}
onMounted(() => {
    measure();
    window.addEventListener("resize", measure);
});
onBeforeUnmount(() => window.removeEventListener("resize", measure));

const sides = [
    {
        key: "phone",
        name: "The phone app",
        range: "760px and narrower",
        icon: "pi pi-mobile",
        changes: [
            "A tab dock at the bottom instead of the sidebar",
            "Bottom sheets instead of popovers",
            "A record's actions in a bar at the bottom",
            "Fields 46px and buttons 42px tall, for a thumb"
        ]
    },
    {
        key: "computer",
        name: "The computer app",
        range: "Wider than 760px",
        icon: "pi pi-desktop",
        changes: [
            "The sidebar and the top bar",
            "Popovers and dialogs",
            "A record's actions in its side column",
            "Fields and buttons 40px tall; from 1024px the layout an eighth denser (an 87.5% root) while reading text keeps its size, fields 35px and a list's toolbar 32px"
        ]
    }
];
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="grid grid-cols-[2fr_3fr] overflow-hidden rounded-control border border-border text-sm font-semibold">
      <div
        class="flex items-center gap-2 px-3 py-2"
        :class="isMobile ? 'bg-accent text-paper' : 'bg-sunken text-text-2'"
      >
        <i
          aria-hidden="true"
          class="pi pi-mobile"
        />
        Phone
      </div>
      <div
        class="flex items-center justify-between gap-2 border-l-2 border-text px-3 py-2"
        :class="isMobile ? 'bg-sunken text-text-2' : 'bg-accent text-paper'"
      >
        <span class="flex items-center gap-2">
          <i
            aria-hidden="true"
            class="pi pi-desktop"
          />
          Computer
        </span>
      </div>
    </div>
    <p class="-mt-3 text-caption text-text-2">
      <span class="font-mono text-text">760px</span> is the line.
      <template v-if="width">
        Your window is {{ width }}px wide: you are seeing {{ isMobile ? "the phone app" : "the computer app" }}.
      </template>
    </p>

    <div class="grid gap-4 md:grid-cols-2">
      <div
        v-for="side in sides"
        :key="side.key"
        class="surface-quiet p-4"
      >
        <p class="flex items-center gap-2 text-h4 text-text">
          <i
            aria-hidden="true"
            :class="side.icon"
          />
          {{ side.name }}
        </p>
        <p class="text-caption text-text-3">
          {{ side.range }}
        </p>
        <ul class="mt-3 grid gap-1.5 text-sm text-text-2">
          <li
            v-for="change in side.changes"
            :key="change"
            class="flex gap-2"
          >
            <i
              aria-hidden="true"
              class="pi pi-check mt-1 text-[11px] text-accent"
            />
            {{ change }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
