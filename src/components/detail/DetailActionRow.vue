<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, type RouteLocationRaw } from "vue-router";

/**
 * A flat row that goes somewhere — call a phone number, write an email, open a
 * map or another page — or, with `button`, does something on the page (opens
 * a sheet; listen with @click). An icon well, then either a label over a value
 * or a single line, and a small "leaves the page" arrow for external links.
 * The hover fill bleeds 8px past the text so the row lines up with the section.
 */
const props = withDefaults(defineProps<{
    icon: string
    /** A small label above the value ("Phone"); omit for a one-line row. */
    label?: string
    value: string
    href?: string
    to?: RouteLocationRaw
    /** A row that acts on the page instead of going anywhere: a <button>. */
    button?: boolean
}>(), {
    label: undefined,
    href: undefined,
    to: undefined,
    button: false
});

const isExternal = computed(() => !!props.href && !props.href.startsWith("tel:") && !props.href.startsWith("mailto:"));
/** Without a destination or an action it is a plain row: no hover fill, no accent — nothing to click. */
const isLink = computed(() => !!props.href || !!props.to || props.button);

/**
 * Only the attributes the element in use takes. A RouterLink handed
 * `href: undefined` as well lets that fallthrough attribute overwrite the href
 * it computes — the row rendered as an <a> with no href: not a link to a
 * screen reader, and out of the tab order.
 */
const linkAttrs = computed(() => {
    if (props.to) return { to: props.to };
    if (props.href) return { href: props.href, rel: isExternal.value ? "noopener" : undefined, target: isExternal.value ? "_blank" : undefined };
    if (props.button) return { type: "button" };
    return {};
});
</script>

<template>
  <component
    :is="to ? RouterLink : href ? 'a' : button ? 'button' : 'div'"
    class="group -mx-2 flex min-h-11 items-center gap-3 rounded-control px-2 py-2 text-sm text-text focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent mobile:mx-0 mobile:min-h-12 mobile:rounded-none mobile:border-b mobile:border-border-2 mobile:px-0 mobile:last:border-b-0"
    :class="[isLink ? 'hover:bg-text/4' : '', button ? 'w-[calc(100%+1rem)] cursor-pointer text-left mobile:w-full' : '']"
    v-bind="linkAttrs"
  >
    <span
      aria-hidden="true"
      class="grid size-8 shrink-0 place-items-center rounded-control bg-text/5 text-text-3"
    >
      <i
        class="text-[14px]"
        :class="icon"
      />
    </span>
    <span class="flex min-w-0 flex-1 flex-col gap-px">
      <span
        v-if="label"
        class="text-[12.5px] leading-tight text-text-3"
      >{{ label }}</span>
      <span
        class="truncate"
        :class="isLink ? 'group-hover:text-accent' : ''"
      >{{ value }}</span>
    </span>
    <i
      v-if="href || to"
      aria-hidden="true"
      class="pi pi-arrow-up-right text-[11px] text-text-3 opacity-0 transition-opacity group-hover:opacity-100 mobile:hidden"
    />
  </component>
</template>
