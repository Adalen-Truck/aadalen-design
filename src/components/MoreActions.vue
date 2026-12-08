<script setup lang="ts">
import Menu from "openvue/menu";
import { ref, useId, useTemplateRef } from "vue";
import { useUiLabels } from "../labels";
import type { MoreActionsItem } from "../types/more-actions";

/**
 * The phone's «⋯»: a round button that opens a page's secondary actions as a
 * menu (0.11.0). A list page puts it in the list bar's `#mobile-actions`,
 * beside the search; a record page in `#mobile-nav`, the nav bar's right side.
 * The page's primary action is not in it: on a list page that is the floating
 * MobilePrimaryAction, on a record page the action bar at the bottom.
 *
 * At most one other icon beside it, for an action used so often that a menu
 * would cost too much (the machine page's camera).
 *
 * `items`: `label`, `icon`, and `command` or `url` (OpenVue's menu items).
 * A menu with nothing in it renders nothing.
 */
withDefaults(defineProps<{
    items: MoreActionsItem[]
    /** The button's accessible name; the app's "More actions" when omitted. */
    label?: string
}>(), {
    label: undefined
});

const labels = useUiLabels();
const menu = useTemplateRef<InstanceType<typeof Menu>>("menu");
/** The button says whether its menu is open, and which menu it opens. */
const menuId = useId();
const expanded = ref(false);

/** Opens or closes the menu; its show and hide events keep `expanded` true to it. */
function toggle (event: Event): void {
    expanded.value = !expanded.value;
    menu.value?.toggle(event);
}
</script>

<template>
  <template v-if="items.length">
    <button
      :aria-controls="menuId"
      :aria-expanded="expanded"
      aria-haspopup="menu"
      :aria-label="label ?? labels.moreActions"
      class="tap-press tap-target relative flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-paper text-text-2 transition-colors hover:border-accent hover:text-accent"
      data-more-actions
      type="button"
      @click="toggle"
    >
      <i
        aria-hidden="true"
        class="pi pi-ellipsis-h text-lg"
      />
    </button>
    <Menu
      :id="menuId"
      ref="menu"
      :model="items"
      popup
      :pt="{ root: 'min-w-56', itemContent: 'text-body', itemLink: 'py-3' }"
      @hide="expanded = false"
      @show="expanded = true"
    />
  </template>
</template>
