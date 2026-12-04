<script setup lang="ts">
import { provide, type VNode } from "vue";

import { LIST_ROW_ITEM } from "./list-row";

/**
 * A ListRowGroup's list item: `<li class="relative min-w-0">` around one
 * ListRowCard. A plain `<li class="min-w-0">` does the same when there is no
 * control; this one exists for the control.
 *
 * `#control`: one control of the card's own at its right edge — an edit
 * pencil on a contact, a checkbox on a checklist row — placed BESIDE the card,
 * never inside it (a button in a link is invalid and unreachable by
 * keyboard). The card makes room for it in place of its chevron. Give the
 * control an aria-label that names the row ("Rediger Ola Nordmann").
 *
 *   <ListRowItem>
 *     <ListRowCard :to="…" :title="contact.name" />
 *     <template #control>
 *       <Button icon="pi pi-pencil" rounded variant="text" :aria-label="…" @click="edit(contact)" />
 *     </template>
 *   </ListRowItem>
 *
 * Selecting several rows is not a control: use ListRowCard's `selecting`.
 */
const slots = defineSlots<{
    default?: () => VNode[]
    control?: () => VNode[]
}>();

provide(LIST_ROW_ITEM, { hasControl: () => Boolean(slots.control) });
</script>

<template>
  <li
    class="card-fade-up relative min-w-0"
    data-list-row-item
  >
    <slot />
    <span
      v-if="slots.control"
      class="pointer-events-none absolute inset-y-0 right-2.5 flex items-center *:pointer-events-auto"
      data-list-row-control
    >
      <slot name="control" />
    </span>
  </li>
</template>
