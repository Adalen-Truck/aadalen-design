<script setup lang="ts">
/**
 * What a list or section shows when it has nothing to show.
 *
 * Two variants, for two different situations:
 *
 * - `default` — for a list that is genuinely empty (nothing exists yet) and
 *   for failures (`tone="error"`): an icon well, a title, one sentence of help
 *   and at most one action. The title names the state ("Ingen bud ennå"); the
 *   help says what will appear here and how it gets here; the action is the
 *   first step, so it is the primary button — unless it is a retry, which is
 *   secondary. Keep the title a short phrase, not the instructions: those go
 *   in the description.
 * - `quiet` — one muted line and, optionally, a text-button way out. For "no
 *   results for these filters": routine while typing, often with the keyboard
 *   open, and never the end of the road, so it must not look like one. No
 *   icon, no description. On a phone it is a bare line; from `md` up it sits
 *   in a dashed box so it still reads as the list's slot. It is a status
 *   region, so a screen reader hears that the search came up empty.
 *
 * `framed` puts the default variant on the list cards' own surface
 * (`surface-quiet`), in the slot the list would fill. Use it where the state
 * replaces a list of cards (DataTable does): a free-floating block on the bare
 * canvas, far below the header, read as a separate island rather than as this
 * list's empty slot. Leave it off inside a card or a detail section, where it
 * would be a card in a card.
 *
 * The icon sits in a pale accent well — the same well the list rows use for
 * their icons — rather than on a dark gradient tile with a glow. The empty
 * state is the calmest moment on the page; a saturated tile made the icon the
 * heaviest thing on it, ahead of the title and the one action that matters.
 *
 * The action: pass `action-label` (and `action-icon`) and listen to `@action`
 * for the standard button, or fill the `#action` slot for anything else — the
 * slot wins.
 */
import { computed, useSlots } from "vue";
import Button from "openvue/button";

type Tone = "neutral" | "error";
type Variant = "default" | "quiet";

const props = withDefaults(defineProps<{
    /** PrimeIcons class for the icon well, e.g. "pi pi-inbox". Ignored when quiet. */
    icon?: string
    title: string
    /** Ignored when quiet: a quiet state is one line. */
    description?: string
    /** "neutral" for empty states, "error" for failures. */
    tone?: Tone
    /** Tighten the vertical padding when shown inside a small surface. */
    compact?: boolean
    /** `quiet` for "nothing matches" — see the component comment. */
    variant?: Variant
    /** On the list cards' surface, in the list's slot — see the component comment. */
    framed?: boolean
    /** Label of the standard action button; emits `action` when pressed. */
    actionLabel?: string
    /** PrimeIcons class for the standard action button. */
    actionIcon?: string
}>(), {
    icon: undefined,
    description: undefined,
    tone: "neutral",
    compact: false,
    variant: "default",
    framed: false,
    actionLabel: undefined,
    actionIcon: undefined
});

const emit = defineEmits<{
    (event: "action"): void
}>();

const slots = useSlots();

const resolvedIcon = computed(() => props.icon ?? (props.tone === "error" ? "pi pi-exclamation-circle" : "pi pi-inbox"));

const isError = computed(() => props.tone === "error");
const isQuiet = computed(() => props.variant === "quiet");
const hasAction = computed(() => Boolean(slots.action) || Boolean(props.actionLabel));

const boxClass = computed(() => {
    // 0.18.0: a third less air. An empty list's box was the loudest thing on
    // its page, louder than the page's own controls (portal QA, 2026-12-23).
    if (props.framed) return ["surface-quiet px-6", props.compact ? "py-6" : "py-8 md:py-10"];
    return ["px-6", props.compact ? "py-8" : "py-12"];
});
</script>

<template>
  <!-- Quiet: one line and the way out. -->
  <div
    v-if="isQuiet"
    class="grid justify-items-center gap-1 px-4 py-5 text-center md:rounded-card md:border md:border-dashed md:border-border md:bg-paper md:px-5 md:py-7"
    data-empty-state="quiet"
    role="status"
  >
    <p class="max-w-sm text-pretty text-sm text-text-2">
      {{ title }}
    </p>
    <slot name="action">
      <Button
        v-if="actionLabel"
        :icon="actionIcon"
        :label="actionLabel"
        size="small"
        type="button"
        variant="text"
        @click="emit('action')"
      />
    </slot>
  </div>

  <div
    v-else
    class="flex flex-col items-center justify-center gap-3 text-center"
    :class="boxClass"
    :data-empty-framed="framed || undefined"
    data-empty-state="default"
  >
    <div
      class="flex size-11 items-center justify-center rounded-card"
      :class="isError ? 'bg-status-danger-bg text-status-danger-fg' : 'bg-accent-soft text-accent'"
      data-arrive-mark
      data-empty-icon
    >
      <span
        aria-hidden="true"
        class="text-xl"
        :class="resolvedIcon"
      />
    </div>

    <div class="grid max-w-md gap-1.5">
      <!-- Display type one step under the page title (h3 against its 24px),
           so the page still leads and the state reads as part of it. -->
      <p class="font-display text-h3 text-balance text-text">
        {{ title }}
      </p>
      <p
        v-if="description"
        class="text-pretty text-body text-text-2"
      >
        {{ description }}
      </p>
    </div>

    <div
      v-if="hasAction"
      class="mt-1"
    >
      <slot name="action">
        <!-- The first step is the primary button; a retry is not a first step. -->
        <Button
          class="tap-target"
          :icon="actionIcon"
          :label="actionLabel"
          :severity="isError ? 'secondary' : undefined"
          type="button"
          :variant="isError ? 'outlined' : undefined"
          @click="emit('action')"
        />
      </slot>
    </div>
  </div>
</template>
