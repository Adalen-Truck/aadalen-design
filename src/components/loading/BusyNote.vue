<script setup lang="ts">
import { useUiLabels } from "../../labels";

/**
 * A small spinner and a line of text for work that is under way while the
 * page stays usable: «Sjekker …», «Oppdaterer …», «Laster opp 2 av 5 …».
 * It is a polite live region (`role="status"`), so a screen reader reads the
 * text when it appears and each time it changes, without interrupting.
 *
 * Keep it mounted and switch `busy`: a live region that exists before its
 * text changes is read reliably; one that appears with its text already in
 * it may not be. With `busy` off it is an empty, invisible region.
 *
 *   <BusyNote :busy="checking">Sjekker registreringsnummeret …</BusyNote>
 *   <BusyNote :busy="uploading" :label="`Laster opp ${done} av ${total} …`" />
 *
 * The spinner turns only for a reader who has not asked for less motion;
 * otherwise it stands still. The words are the app's: the kit's own
 * «Laster» (`UI_LABELS.loading`) is only the fallback.
 */
withDefaults(defineProps<{
    /** The work is under way: the spinner and the text show. */
    busy?: boolean
    /** The text; the default slot replaces it. */
    label?: string
}>(), {
    busy: true,
    label: undefined
});

const uiLabels = useUiLabels();
</script>

<template>
  <span
    aria-live="polite"
    class="inline-flex min-w-0 items-center gap-2 text-sm text-text-2"
    data-busy-note
    role="status"
  >
    <template v-if="busy">
      <span
        aria-hidden="true"
        class="size-[1em] shrink-0 rounded-full border-2 border-border-strong border-t-text-2 motion-safe:animate-spin"
        data-busy-note-spinner
      />
      <span class="min-w-0">
        <slot>{{ label ?? uiLabels.loading }}</slot>
      </span>
    </template>
  </span>
</template>
