<script setup lang="ts">
import { useDetailAside } from "./detail-aside";

/**
 * A section of a flat detail page — what used to be a card. No box: a title,
 * the content, and a hairline under it (none under the last section of a
 * column) — on a phone too: a long record page (the mechanic's job runs to
 * eleven sections) would otherwise read as one column, with a heading the
 * only landmark (#186). Only the desktop side column is spaced, not ruled; a
 * side-column section carries its own top space, so the spacing holds in any
 * wrapper (the agreement's signing rail, a page's own div).
 *
 * `collapsible` renders it as <details> (closed unless `open`), for content a
 * reader opens on purpose — a permission matrix, a long spec list. Bind
 * `v-model:open` to keep the state yourself (e.g. across route changes).
 */
withDefaults(defineProps<{
    title?: string
    /** A count beside the title, in the muted UI face. */
    count?: number | string
    /** A muted word after the title ("valgfritt"), outside the count's meaning. */
    note?: string
    /** Marks a required section with a red asterisk (decorative: the controls carry `required`). */
    required?: boolean
    /** The heading's id, for a control group inside labelled by it (`aria-labelledby`). */
    headingId?: string
    /** The side column's quieter title (15px); the main column's is 16.5px. */
    size?: "md" | "sm"
    collapsible?: boolean
    open?: boolean
}>(), {
    title: undefined,
    count: undefined,
    note: undefined,
    required: false,
    headingId: undefined,
    size: "md",
    collapsible: false,
    open: false
});

const emit = defineEmits<{
    (event: "update:open", value: boolean): void
}>();

const inAside = useDetailAside();

/** <details> toggles itself; report it so a parent's `v-model:open` follows. */
function onToggle (event: Event): void {
    if (event.target instanceof HTMLDetailsElement) emit("update:open", event.target.open);
}
</script>

<template>
  <component
    :is="collapsible ? 'details' : 'section'"
    class="group/section"
    :class="inAside ? 'pt-6' : 'border-b border-border-2 py-5 last:border-b-0'"
    :data-detail-collapsible="collapsible || undefined"
    :open="collapsible ? open : undefined"
    @toggle="onToggle"
  >
    <component
      :is="collapsible ? 'summary' : 'div'"
      v-if="title || $slots.actions"
      class="mb-2.5 flex min-h-7 list-none items-center justify-between gap-3 mobile:mb-2 [&::-webkit-details-marker]:hidden"
      :class="collapsible ? 'cursor-pointer' : ''"
    >
      <h2
        :id="headingId"
        class="flex min-w-0 items-baseline gap-2.5 font-display font-semibold text-text mobile:text-lead"
        :class="size === 'sm' ? 'text-body' : 'text-lead'"
      >
        <span class="min-w-0">{{ title }}<span
          v-if="required"
          aria-hidden="true"
          class="text-status-danger-fg"
        > *</span></span>
        <!-- A real space: the flex gap separates the two visually, but the
             heading's text (and a screen reader) would run them together. -->
        <template v-if="note">
          {{ " " }}
        </template>
        <span
          v-if="note"
          class="font-sans text-meta font-normal text-text-3"
        >{{ note }}</span>
        <!-- No «0»: an empty section says so in its body (DetailEmpty). -->
        <span
          v-if="count !== undefined && count !== '' && Number(count) !== 0"
          class="font-sans text-meta font-normal text-text-3"
        >{{ count }}</span>
      </h2>
      <span class="flex shrink-0 items-center gap-2.5">
        <slot name="actions" />
        <i
          v-if="collapsible"
          aria-hidden="true"
          class="pi pi-chevron-down text-[13px] text-text-3 group-open/section:rotate-180 motion-safe:transition-transform"
        />
      </span>
    </component>
    <slot />
  </component>
</template>
