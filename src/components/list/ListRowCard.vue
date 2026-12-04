<script setup lang="ts">
import { computed, inject, type VNode } from "vue";
import { RouterLink, type RouteLocationRaw } from "vue-router";

import type { DetailStatusTone } from "../../types/detail";
import {
    LIST_ROW_ITEM, LIST_ROW_UNIFORM, listRowBudget, listRowFoldAttrs, listRowGridClass, listRowRail, provideListRowRegistry,
    type ListRowTone
} from "./list-row";

/**
 * THE list item card — one per thing, in a list of like things, everywhere in
 * the app (trade-ins, the marketplace, bids, orders, agreements, …). Put it in
 * a ListRowGroup (or any `ul.grid.gap-2.grid-cols-[minmax(0,1fr)]`), one per
 * `li`.
 *
 *   ┌─┬────────┬──────────────────────────────┬─────────┬─────────┬──┐
 *   │▌│ #lead  │ eyebrow  INN-00123 [CHIP]     │ #figures│ #status │ ›│
 *   │▌│  48px  │ title    Volvo EC220E (2 lines)│ columns │  9rem   │  │
 *   │▌│        │ meta     2019 · 4 210 timer    │         │         │  │
 *   └─┴────────┴──────────────────────────────┴─────────┴─────────┴──┘
 *    rail (tone)                                                 #trailing
 *
 * Wide, the figures and the status are fixed-width columns, so they line up
 * down the list. Narrow — a phone, a side column — they fold under the text:
 * the status first, then each figure as "Label value". One container-query
 * rule decides, for every card alike: the columns sit beside the text when
 * 21rem is left for the lead, the text and the chevron. The card knows its
 * columns' widths, so one figure and a status fold below a 40rem card, two
 * figures and a status below 48rem (list-row.ts). No media breakpoints.
 *
 *   <ListRowGroup :heading="t('tradeIn.status.offerGiven')" :count="machines.length">
 *     <ListRowItem v-for="m in machines" :key="m.id">
 *       <ListRowCard
 *         :to="{ name: 'trade-in-machines.detail', params: { id: m.id } }"
 *         tone="warn"
 *         :reference="m.number"
 *         :chip="category"
 *         :title="m.model"
 *         :meta="'2019 · 4 210 timer · Trondheim'"
 *       >
 *         <template #lead><ListRowThumb :src="m.thumbnailUrl" /></template>
 *         <template #figures><ListRowFigure :label="t('…offer')" :value="price" emphasis="strong" /></template>
 *         <template #status><DetailStatusBadge tone="warn" :label="status" /></template>
 *       </ListRowCard>
 *     </ListRowItem>
 *   </ListRowGroup>
 *
 * The element: a RouterLink when given `to`; otherwise a button that emits
 * `click`. With `plain`, neither: a row the reader may look at but not open
 * (a register they cannot edit) is a plain element with no chevron, no hover
 * and no tab stop — an affordance that does nothing is worse than none.
 * With `selecting`, always a button: a click emits `toggle` instead,
 * `aria-pressed` says whether it is `selected`, and a check replaces the
 * chevron. It has no aria-label on purpose — its visible text is its name, so
 * a screen reader hears the figures and the status too.
 *
 * Props (text): `title` / `#title` (semibold, wraps to two lines), `meta` /
 * `#meta` (13px, one line), `reference` / `#eyebrow` (the mono accent ref;
 * the slot replaces the reference text only) and `chip` + `chipTone` (a small
 * caps chip after it; `#chip` puts a component of its own there instead, e.g.
 * a badge with a mark). The default slot adds lines under the meta line — one
 * line each, `truncate text-[13px] text-text-2` (or `text-text-3` for a quote).
 *
 * Do:
 * - Give every card in one list the same figures and the same `#status`
 *   (a figure with no value keeps its column), or they fold at different widths.
 * - Let `tone` match the badge's tone; `none` only when the list has no status.
 * - Set `hide-status-when-folded` when a ListRowGroup heading already names
 *   the status (a list grouped by status): folded, the badge would repeat it.
 * - Set `meta-beside-title` when the meta is short facts that read as part of
 *   the name (a machine's location and contact): on a wide card they follow
 *   the title on its line, and drop under it only when they do not fit.
 * Don't:
 * - Put a button or a link in any slot — the card IS the control. A control
 *   of its own goes in ListRowItem's `#control`, beside the card.
 * - Wrap it in another card, or give it padding, a border or a shadow.
 */
const props = withDefaults(defineProps<{
    /** Navigate here: the card renders as a RouterLink. */
    to?: RouteLocationRaw
    /** The status rail. `neutral` keeps an empty rail; `none` drops it (a list with no status). */
    tone?: ListRowTone
    title?: string
    meta?: string
    /** The mono accent reference on the eyebrow line ("INN-00123", "AO-31330"). */
    reference?: string
    /** A small caps chip after the reference (a category, a type). */
    chip?: string
    chipTone?: DetailStatusTone
    /** Multi-select mode: the card toggles instead of opening. */
    selecting?: boolean
    selected?: boolean
    /** Folded, drop the status: the group heading already names it. */
    hideStatusWhenFolded?: boolean
    /** Wide, the meta follows the title on its line (it wraps under when it does not fit). */
    metaBesideTitle?: boolean
    /** Not a control: no link, no button, no chevron (a row the reader cannot act on). */
    plain?: boolean
}>(), {
    to: undefined,
    tone: "none",
    title: undefined,
    meta: undefined,
    reference: undefined,
    chip: undefined,
    chipTone: "neutral",
    selecting: false,
    selected: false,
    hideStatusWhenFolded: false,
    metaBesideTitle: false,
    plain: false
});

const emit = defineEmits<{
    /** A click on a card without `to`, outside selecting mode. */
    (event: "click", value: MouseEvent): void
    /** A click in selecting mode. */
    (event: "toggle"): void
}>();

const slots = defineSlots<{
    /** One 48px well: ListRowThumb, ListRowIcon or ListRowDate. */
    lead?: () => VNode[]
    /** Replaces the reference text (the chip stays), e.g. a highlighted serial. */
    eyebrow?: () => VNode[]
    /** In the chip's place, for a badge that is more than words (a mark and a name). */
    chip?: () => VNode[]
    title?: () => VNode[]
    meta?: () => VNode[]
    /** Further one-line notes under the meta line. */
    default?: () => VNode[]
    /** ListRowFigures, in column order. */
    figures?: () => VNode[]
    /** One DetailStatusBadge. */
    status?: () => VNode[]
    /** Replaces the chevron (non-interactive content only). */
    trailing?: () => VNode[]
}>();

const { columns } = provideListRowRegistry();
const item = inject(LIST_ROW_ITEM, null);
// In a `uniform` group, the lines a row lacks are kept (empty), so the rows match.
const uniform = inject(LIST_ROW_UNIFORM, false);

const isPlain = computed(() => props.plain && !props.selecting);
const isLink = computed(() => props.to !== undefined && !props.selecting && !isPlain.value);
const element = computed(() => (isPlain.value ? "div" : isLink.value ? RouterLink : "button"));
const rail = computed(() => listRowRail(props.tone));
const hasSecondary = computed(() => columns.value.some(column => column.repeatsMeta));

// Slot presence is read at render time, never in a computed: `slots` is not
// reactive, so a computed would keep the first render's answer (a serial
// that appears in the eyebrow once a search matches it, say).
const hasColumns = () => Boolean(slots.figures || slots.status);
const hasEyebrow = () => Boolean(slots.eyebrow || props.reference || props.chip || slots.chip);
const grid = () => listRowGridClass(Boolean(slots.lead), hasColumns());

const chipClass = computed(() => (props.chipTone === "neutral"
    ? "bg-sunken text-text-2"
    : {
        ok: "bg-status-ok-bg text-status-ok-fg",
        warn: "bg-status-warn-bg text-status-warn-fg",
        info: "bg-status-info-bg text-status-info-fg",
        danger: "bg-status-danger-bg text-status-danger-fg"
    }[props.chipTone]));

// An outline, not a ring or a border colour: `.surface-quiet` is unlayered CSS
// and sets both border and box-shadow, so those utilities would never show.
const selectedClass = computed(() => (props.selecting && props.selected ? "outline-2 -outline-offset-1 outline-accent" : ""));

/** The element's own attributes, and the fold step it asks theme.css's variants about. */
function rootAttrs (): Record<string, unknown> {
    const fold = listRowFoldAttrs(listRowBudget(columns.value, Boolean(slots.status)));
    if (isPlain.value) return fold;
    return isLink.value
        ? { to: props.to, ...fold }
        : { "type": "button", "aria-pressed": props.selecting ? props.selected : undefined, ...fold };
}

function onClick (event: MouseEvent): void {
    if (props.selecting) {
        emit("toggle");
        return;
    }
    emit("click", event);
}
</script>

<template>
  <component
    :is="element"
    v-bind="rootAttrs()"
    class="surface-quiet flex w-full min-w-0 items-stretch overflow-hidden p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    :class="[selectedClass, isPlain ? '' : 'is-interactive']"
    data-list-row
    v-on="isLink || isPlain ? {} : { click: onClick }"
  >
    <span
      v-if="rail"
      aria-hidden="true"
      class="w-1 shrink-0"
      :class="rail"
      data-list-row-rail
    />

    <!-- The query container the fold variants ask (list-row.ts). -->
    <span class="@container/list-row min-w-0 flex-1">
      <span
        class="grid items-center gap-x-3 py-3 pr-3 list-row-wide:gap-x-4 list-row-wide:pr-4"
        :class="[grid(), rail ? 'pl-3' : 'pl-4']"
      >
        <span
          v-if="slots.lead"
          class="flex [grid-area:lead]"
          data-list-row-lead
        >
          <slot name="lead" />
        </span>

        <span class="grid min-w-0 content-center gap-0.5 [grid-area:text]">
          <span
            v-if="uniform && !hasEyebrow()"
            aria-hidden="true"
            class="font-mono text-[12.5px]"
            data-list-row-eyebrow-placeholder
          >&nbsp;</span>
          <span
            v-else-if="hasEyebrow()"
            class="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5"
            data-list-row-eyebrow
          >
            <span
              v-if="slots.eyebrow || reference"
              class="min-w-0 truncate font-mono text-[12.5px] text-accent"
            >
              <slot name="eyebrow">{{ reference }}</slot>
            </span>
            <span
              v-if="slots.chip"
              class="flex max-w-full min-w-0 shrink-0"
            >
              <slot name="chip" />
            </span>
            <span
              v-else-if="chip"
              class="max-w-full shrink-0 truncate rounded-control px-1.5 py-0.5 text-[10px] leading-snug font-bold tracking-wide uppercase"
              :class="chipClass"
            >{{ chip }}</span>
          </span>
          <!-- Title and meta: two lines of the text grid (`contents`), or,
               with `meta-beside-title` on a wide card, one wrapping row —
               the meta takes the title's line when it fits whole, else the
               next one. On the baseline, so the 13px meta reads on the
               title's line rather than floating in it. -->
          <span
            class="min-w-0"
            :class="metaBesideTitle
              ? 'grid gap-0.5 list-row-wide:flex list-row-wide:flex-wrap list-row-wide:items-baseline list-row-wide:gap-x-4'
              : 'contents'"
          >
            <span
              v-if="slots.title || title"
              class="line-clamp-2 min-w-0 font-semibold text-text wrap-break-word"
              data-list-row-title
            >
              <slot name="title">{{ title }}</slot>
            </span>
            <span
              v-if="slots.meta || meta"
              class="min-w-0 truncate text-[13px] text-text-2"
              :class="hasSecondary ? 'list-row-full:hidden' : ''"
              data-list-row-meta
            >
              <slot name="meta">{{ meta }}</slot>
            </span>
            <span
              v-else-if="uniform"
              aria-hidden="true"
              class="min-w-0 text-[13px]"
              data-list-row-meta-placeholder
            >&nbsp;</span>
          </span>
          <slot />
        </span>

        <!-- Folded: one wrapping row under the text, the status first.
             Wide: fixed columns, the status last, on the figures' value
             line (last baseline): centred on a two-line figure, the badge
             floated between its label and its value. The children carry the
             folded row's top margin, so a row that has nothing to show
             takes no space. -->
        <span
          v-if="hasColumns()"
          class="flex min-w-0 flex-wrap items-center gap-x-3 [grid-area:cols] list-row-wide:flex-nowrap list-row-wide:items-baseline-last list-row-wide:gap-x-4"
          data-list-row-columns
        >
          <slot name="figures" />
          <span
            v-if="slots.status"
            class="order-first min-w-0 list-row-folded:mt-1 list-row-wide:order-none list-row-wide:w-36"
            :class="hideStatusWhenFolded ? 'hidden list-row-wide:flex' : 'flex'"
            data-list-row-status
          >
            <slot name="status" />
          </span>
        </span>

        <span
          class="flex items-center [grid-area:trail]"
          data-list-row-trailing
        >
          <!-- Room for ListRowItem's #control, which sits over this spot. -->
          <span
            v-if="item?.hasControl()"
            aria-hidden="true"
            class="block w-10"
          />
          <span
            v-else-if="selecting"
            aria-hidden="true"
            class="grid size-6 place-items-center rounded-full border-2 transition-colors duration-150"
            :class="selected ? 'border-accent bg-accent text-paper' : 'border-border-strong bg-paper'"
          >
            <i
              v-if="selected"
              class="list-row-tick pi pi-check text-[11px]"
            />
          </span>
          <slot
            v-else-if="!isPlain || slots.trailing"
            name="trailing"
          >
            <i
              aria-hidden="true"
              class="pi pi-chevron-right text-xs text-text-3"
            />
          </slot>
        </span>
      </span>
    </span>
  </component>
</template>

<style scoped>
/* The tick arrives with a small overshoot when a row is selected; clearing
   just removes it. */
@media (prefers-reduced-motion: no-preference) {
  .list-row-tick {
    display: inline-block;
    animation: list-row-tick 240ms var(--ease-out) both;
  }

  @keyframes list-row-tick {
    0% {
      opacity: 0;
      transform: scale(0.5);
    }

    60% {
      opacity: 1;
      transform: scale(1.15);
    }

    100% {
      transform: scale(1);
    }
  }
}
</style>
