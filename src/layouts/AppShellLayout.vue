<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRouter } from "vue-router";
import Button from "primevue/button";
import Toolbar from "primevue/toolbar";
import { useUiLabels } from "../labels";

type Props = {
    sidebarOpen?: boolean
    closeOnRouteChange?: boolean
    mode?: "colorful" | "white" | "ink"
    /**
     * The page background. `canvas` (default) is the off-white backdrop that cards
     * sit on. `paper` is for pages laid out WITHOUT cards — structure from columns
     * and rules rather than boxes — where a backdrop behind nothing would read as
     * an empty band. The topbar is already paper, so a paper page is one continuous
     * surface under a hairline.
     */
    surface?: "canvas" | "paper"
};

const props = withDefaults(defineProps<Props>(), {
    closeOnRouteChange: true,
    mode: "colorful",
    surface: "canvas"
});

const emit = defineEmits<{
    (event: "update:sidebarOpen", value: boolean): void
}>();

const router = useRouter();
const internalSidebarOpen = ref(false);

const sidebarOpen = computed({
    get: () => props.sidebarOpen ?? internalSidebarOpen.value,
    set: value => {
        if (props.sidebarOpen === undefined) {
            internalSidebarOpen.value = value;
        }
        emit("update:sidebarOpen", value);
    }
});

const shouldCloseOnRouteChange = computed(() => props.closeOnRouteChange !== false);

// Publishes `--app-rail`: the desktop sidebar's width, so viewport-fixed overlays
// (e.g. SelectionActionBar) can offset their left edge and not cover the sidebar.
// 0 below lg (no sidebar); the mode's sidebar width from lg up. Widths mirror the
// desktop <aside> classes below (ink w-[268px], others w-72 = 18rem).
//
// Also publishes `--app-topbar`: the topbar's height. The topbar is sticky at
// z-20, so ANYTHING else that sticks has to start below it or scroll underneath
// — a page-level sticky rail pinned at `top-4` disappears behind it. Sticky
// content offsets from this variable rather than guessing a pixel value; the
// header below is given a matching min-height so the number stays true. It is 0
// on mobile, where the topbar is hidden.
const railClass = computed(() =>
    props.mode === "ink"
        ? "[--app-rail:0px] lg:[--app-rail:268px] [--app-topbar:4rem] mobile:[--app-topbar:0px]"
        : "[--app-rail:0px] lg:[--app-rail:18rem] [--app-topbar:4rem] mobile:[--app-topbar:0px]"
);

function openSidebar () {
    sidebarOpen.value = true;
}

function closeSidebar () {
    sidebarOpen.value = false;
}

watch(
    () => router.currentRoute.value.fullPath,
    () => {
        if (shouldCloseOnRouteChange.value) {
            closeSidebar();
        }
    }
);

const uiLabels = useUiLabels();
</script>

<template>
  <div
    class="min-h-screen text-text lg:flex"
    :class="[props.surface === 'paper' ? 'bg-paper' : 'bg-canvas', railClass]"
  >
    <!-- Mobile drawer -->
    <div
      class="fixed inset-0 z-40 lg:hidden"
      :class="sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'"
    >
      <div
        class="absolute inset-0 bg-ink/40 transition-opacity duration-300 ease-out"
        :class="sidebarOpen ? 'opacity-100' : 'opacity-0'"
        @click="closeSidebar"
      />
      <aside
        class="relative z-10 flex h-full w-72 flex-col shadow-xl transition-transform duration-300 ease-drawer"
        :class="[
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          props.mode === 'white' ? 'bg-paper border-r border-border'
          : props.mode === 'ink' ? 'bg-ink'
            : 'bg-accent-strong',
        ]"
      >
        <div
          class="flex items-center justify-between pl-4 pr-2 py-4 -mb-4 border-b"
          :class="props.mode === 'ink' ? 'border-white/10'
            : props.mode === 'white' ? 'border-border'
              : 'border-accent-strong'"
        >
          <slot
            :mode="props.mode"
            name="brand"
          />
          <Button
            :aria-label="uiLabels.close"
            icon="pi pi-times"
            rounded
            severity="secondary"
            variant="text"
            @click="closeSidebar"
          />
        </div>
        <slot
          :close="closeSidebar"
          :is-open="sidebarOpen"
          :mode="props.mode"
          name="sidebar"
          :open="openSidebar"
        />
      </aside>
    </div>

    <!-- Desktop sidebar (sits at the top-level, sticky full height,
         so its top edge sits ABOVE the topbar in ink mode). -->
    <aside
      class="hidden flex-col lg:flex sticky top-0 h-screen overflow-y-auto z-30 shrink-0"
      :class="[
        props.mode === 'ink' ? 'w-[268px] bg-ink border-r border-white/5'
        : props.mode === 'white' ? 'w-72 bg-paper border-r border-border'
          : 'w-72 bg-accent-strong border-r border-accent-strong',
      ]"
    >
      <div
        v-if="props.mode === 'ink'"
        class="px-4 pt-5 pb-3"
      >
        <slot
          :mode="props.mode"
          name="brand"
        />
      </div>
      <slot
        :close="closeSidebar"
        :is-open="sidebarOpen"
        :mode="props.mode"
        name="sidebar"
        :open="openSidebar"
      />
    </aside>

    <!-- Main column: topbar + content -->
    <div class="flex min-w-0 flex-1 flex-col">
      <!-- min-h matches the `--app-topbar` value published above: sticky page
           content offsets from that variable, so the two must agree. -->
      <header
        class="sticky top-0 z-20 flex min-h-(--app-topbar) items-center border-b mobile:hidden"
        :class="props.mode === 'ink' ? 'border-border bg-paper' : 'border-border bg-paper'"
      >
        <!-- w-full: the header is now a flex row (to centre the bar within its
             min-height), so the toolbar has to be told to span it. -->
        <Toolbar :pt="{ root: 'w-full! px-4! py-3! md:px-6! lg:px-8! bg-transparent! border-0!' }">
          <template #start>
            <div class="flex items-center gap-3">
              <div class="lg:hidden">
                <Button
                  :aria-label="uiLabels.openMenu"
                  icon="pi pi-bars"
                  rounded
                  severity="secondary"
                  variant="text"
                  @click="openSidebar"
                />
              </div>
              <div
                v-if="props.mode !== 'ink'"
                class="hidden lg:block"
              >
                <slot
                  :mode="props.mode"
                  name="brand"
                />
              </div>
              <slot name="start-actions" />
            </div>
          </template>
          <template #end>
            <div class="flex items-center gap-2">
              <slot name="end-actions" />
            </div>
          </template>
        </Toolbar>
      </header>

      <main class="flex min-h-0 flex-1 flex-col px-4 py-6 md:px-6 lg:px-8">
        <slot />
      </main>
    </div>
  </div>
</template>
