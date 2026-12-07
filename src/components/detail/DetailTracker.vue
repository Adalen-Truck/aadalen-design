<script setup lang="ts">
import { computed } from "vue";
import type { DetailTrackerStep } from "../../types/detail";

/**
 * Where a record is in its life, as a flat detail page shows it: an order on
 * its way, a trade-in under assessment, a bid waiting for an answer. The one
 * raised card on such a page — the reader's first question, so it may stand
 * out — a paper surface with a soft shadow.
 *
 * Done steps in the accent; the current one as an accent ring with a halo, or
 * in warn when it waits on the reader (`attention` — "waiting for your
 * answer", "awaiting payment"). A step may carry a short note under it (a
 * date, "venter på deg"). Across the card where it is wide enough — each step
 * centred in an equal share, so the row sits in the middle — and down it where
 * not (a phone, a squeezed desktop column): the decision is the card's own
 * width, not the viewport's, since the main column beside the side column is
 * under 400px wide at 1100px.
 *
 * State is given in words for screen readers too (`labels`), never by colour
 * alone. The `footer` slot sits under a hairline inside the card (who carries
 * an order, a delivery remark).
 */
const props = defineProps<{
    steps: DetailTrackerStep[]
    /**
     * The list's accessible name ("Ordrens fremdrift"). Always give one; write it
     * `aria-label="…"`. Optional in the type only: vue-tsc reads a hyphenated
     * `aria-label` on a component as the HTML attribute, not this prop, and
     * reported a required prop as missing (0.9.2). Vue still passes it here.
     */
    ariaLabel?: string
    /** Screen-reader words for a done and the current step, in the page's language. */
    labels: { done: string; current: string }
}>();

/** Three steps get thirds, four quarters, five fifths — never a lopsided row. */
const columns = computed(() => ({
    2: "@[480px]:grid-cols-2",
    3: "@[480px]:grid-cols-3",
    4: "@[480px]:grid-cols-4",
    5: "@[560px]:grid-cols-5"
})[props.steps.length] ?? "@[480px]:grid-cols-4");

/** Five steps need more room before they fit side by side. */
const across = computed(() => (props.steps.length >= 5 ? "@[560px]" : "@[480px]"));

function textClass (step: DetailTrackerStep): string {
    if (step.state === "done") return "text-text";
    if (step.state === "todo") return "text-text-3";
    return step.attention ? "text-status-warn-fg" : "text-accent-strong";
}

function dotClass (step: DetailTrackerStep): string {
    if (step.state === "done") return "border-accent bg-accent";
    if (step.state === "todo") return "border-border bg-paper";
    return step.attention
        ? "border-status-warn-mark bg-status-warn-mark ring-4 ring-status-warn-mark/20"
        : "border-accent bg-paper ring-4 ring-accent/20";
}
</script>

<template>
  <div class="@container rounded-card border border-border bg-paper px-6 py-6 shadow-card mobile:px-5 mobile:py-5">
    <ol
      :aria-label="ariaLabel"
      class="grid grid-cols-[minmax(0,1fr)]"
      :class="columns"
    >
      <li
        v-for="(step, i) in steps"
        :key="step.key"
        :aria-current="step.state === 'now' ? 'step' : undefined"
        class="relative min-w-0 pb-3.5 pl-7 text-sm last:pb-0"
        :class="[
          textClass(step),
          across === '@[560px]'
            ? '@[560px]:px-2 @[560px]:pt-7 @[560px]:pb-0 @[560px]:text-center @[560px]:text-[13.5px]'
            : '@[480px]:px-2 @[480px]:pt-7 @[480px]:pb-0 @[480px]:text-center @[480px]:text-[13.5px]'
        ]"
      >
        <!-- The connector to the next step: down when narrow; across when wide,
             from this dot to the next — each dot sits in the middle of an equal
             share, so the next one is a whole share (100%) further on. -->
        <span
          v-if="i < steps.length - 1"
          aria-hidden="true"
          class="absolute top-4.25 -bottom-px left-1.25 w-0.5"
          :class="[
            step.state === 'done' ? 'bg-accent' : 'bg-border',
            across === '@[560px]'
              ? '@[560px]:top-1.75 @[560px]:right-[calc(-50%+14px)] @[560px]:bottom-auto @[560px]:left-[calc(50%+14px)] @[560px]:h-0.5 @[560px]:w-auto'
              : '@[480px]:top-1.75 @[480px]:right-[calc(-50%+14px)] @[480px]:bottom-auto @[480px]:left-[calc(50%+14px)] @[480px]:h-0.5 @[480px]:w-auto'
          ]"
        />
        <span
          aria-hidden="true"
          class="absolute top-0.75 left-0 z-10 size-3 rounded-full border-2"
          :class="[
            dotClass(step),
            across === '@[560px]'
              ? '@[560px]:top-0 @[560px]:left-1/2 @[560px]:size-4 @[560px]:-translate-x-1/2'
              : '@[480px]:top-0 @[480px]:left-1/2 @[480px]:size-4 @[480px]:-translate-x-1/2'
          ]"
        />
        <!-- Wraps rather than truncates: a long label in a narrow share. -->
        <b class="block font-semibold text-pretty wrap-break-word">{{ step.label }}</b>
        <span
          v-if="step.note"
          class="mt-0.5 block text-[13px] text-pretty text-text-3"
        >{{ step.note }}</span>
        <span
          v-if="step.state !== 'todo'"
          class="sr-only"
        >({{ step.state === 'done' ? labels.done : labels.current }})</span>
      </li>
    </ol>

    <div
      v-if="$slots.footer"
      class="mt-5 grid gap-1.5 border-t border-border-2 pt-4 text-[13.5px] text-text-2"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
