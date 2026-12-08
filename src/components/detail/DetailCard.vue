<script setup lang="ts">
/**
 * A list item on a flat detail page. Sections themselves are never boxed, but
 * when a section is a list of like things — service jobs, visits, invoice
 * lines — each item is a card. It is the app's one list-item surface, the
 * same as ListRowCard's (`surface-quiet`: paper, a hairline border, the card
 * radius and the soft card shadow, 16px in from the left and 12px from top
 * and bottom), so a job on a machine page and a trade-in in its list read as
 * the same kind of thing.
 *
 * Put cards in a list with an 8px gap (`grid gap-2 grid-cols-[minmax(0,1fr)]`),
 * and render the card as that list's item (`as="li"`, the default). Where the
 * item is a whole record with a status and figures — a row a list page would
 * show — use ListRowCard instead; DetailCard is for free-form content.
 *
 * `highlighted` outlines the one the page is about ("this visit");
 * `interactive` adds the hover lift for a card that opens something.
 */
withDefaults(defineProps<{
    as?: string
    highlighted?: boolean
    interactive?: boolean
}>(), {
    as: "li",
    highlighted: false,
    interactive: false
});
</script>

<template>
  <!-- The highlight is an outline, not a ring or a border colour: it sits
       over `.surface-quiet`'s own border and shadow instead of replacing them,
       so a highlighted card keeps its edge. -->
  <component
    :is="as"
    class="surface-quiet relative min-w-0 px-4 py-3"
    :class="[
      interactive ? 'is-interactive' : '',
      highlighted ? 'outline-2 -outline-offset-1 outline-accent' : ''
    ]"
    data-detail-card
  >
    <slot />
  </component>
</template>
