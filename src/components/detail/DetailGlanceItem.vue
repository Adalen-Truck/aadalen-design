<script setup lang="ts">
import { computed, inject } from "vue";
import SkeletonLine from "../loading/SkeletonLine.vue";
import { DETAIL_GLANCE_CARD_FALLBACK, DETAIL_GLANCE_LOADING, DETAIL_GLANCE_VARIANT, GLANCE_ICON_CLASS, GLANCE_TILE_CLASS, type DetailGlanceTone } from "./glance-tone";

/**
 * One fact in a DetailGlance: a sentence-case label, the value in the display
 * face at 17px, and an optional muted sub-line (`sub` slot). A value that is an
 * absence ("Not scheduled") passes `muted`.
 *
 * A page's key figures («12 Planlagt», «3 Forsinket») are the same strip under
 * the page title, with an `icon` before each label coloured by its `tone`
 * (0.9.0; the portal's competence strip, TryggJobb's and Utleiepark's key
 * figures). They report and never filter: the list's filter chips select.
 */
withDefaults(defineProps<{
    label: string
    value?: string | number
    muted?: boolean
    /** An icon class before the label: «pi pi-calendar». */
    icon?: string
    /** The icon's colour; the figure stays in the text colour. */
    tone?: DetailGlanceTone
}>(), {
    value: undefined,
    muted: false,
    icon: undefined,
    tone: "neutral"
});

const variant = inject(DETAIL_GLANCE_VARIANT, DETAIL_GLANCE_CARD_FALLBACK);
// DetailGlance `loading`: the label stays, a bar of the figure's size stands in for it.
const glanceLoading = inject(DETAIL_GLANCE_LOADING, undefined);
const loading = computed(() => glanceLoading?.value ?? false);
</script>

<template>
  <!-- A card (DetailGlance variant="cards"), as TryggJobb's summary cards: a white
       card, the icon in a square tinted by the tone, the figure large with its label
       under it. The label comes first in the markup (a screen reader says «Feilet,
       2»); `order` puts the figure on top. A sub-line is a second <dd>, last.
       The card is the <dl>'s group <div>, so its <dt> and <dd>s must be its own
       children (axe: definition-list, dlitem): the icon's square lives inside the
       <dt>, placed in the card's left padding. 0.12.0 wrapped them in a second div. -->
  <div
    v-if="variant === 'cards'"
    class="relative flex min-w-0 flex-col justify-center rounded-card border border-border bg-paper p-4"
    :class="icon ? 'min-h-[4.5rem] pl-[4.25rem]' : ''"
  >
    <dt class="order-2 text-caption leading-snug text-text-2 [overflow-wrap:anywhere]">
      <span
        v-if="icon"
        aria-hidden="true"
        class="absolute top-1/2 left-4 flex size-10 -translate-y-1/2 items-center justify-center rounded-control"
        :class="GLANCE_TILE_CLASS[tone]"
      >
        <i
          class="text-[1.125rem]"
          :class="[icon, GLANCE_ICON_CLASS[tone]]"
        />
      </span>
      <slot name="label">
        {{ label }}
      </slot>
    </dt>
    <dd class="order-1 min-w-0">
      <span
        class="block truncate font-display text-[1.375rem] leading-tight font-semibold tabular-nums"
        :class="muted ? 'text-text-3' : 'text-text'"
        :title="loading || value === undefined ? undefined : String(value)"
      >
        <SkeletonLine
          v-if="loading"
          width="3.5rem"
        />
        <slot v-else>{{ value }}</slot>
      </span>
    </dd>
    <dd
      v-if="$slots.sub"
      class="order-3 mt-0.5 truncate text-caption text-text-3"
    >
      <SkeletonLine
        v-if="loading"
        width="6rem"
      />
      <slot
        v-else
        name="sub"
      />
    </dd>
  </div>
  <div v-else>
    <dt class="mb-[5px] flex items-center gap-1.5 text-caption text-text-3">
      <i
        v-if="icon"
        aria-hidden="true"
        class="shrink-0 text-[11px]"
        :class="[icon, GLANCE_ICON_CLASS[tone]]"
      />
      <slot name="label">
        {{ label }}
      </slot>
    </dt>
    <dd class="min-w-0">
      <!-- The value truncates in a narrow strip; the title keeps it readable. -->
      <span
        class="block truncate font-display text-lead font-semibold tabular-nums"
        :class="muted ? 'text-text-3' : 'text-text'"
        :title="loading || value === undefined ? undefined : String(value)"
      >
        <SkeletonLine
          v-if="loading"
          width="4.5rem"
        />
        <slot v-else>{{ value }}</slot>
      </span>
      <span
        v-if="$slots.sub"
        class="mt-[3px] block truncate text-meta text-text-3"
      ><SkeletonLine
        v-if="loading"
        width="6rem"
      /><slot
        v-else
        name="sub"
      /></span>
    </dd>
  </div>
</template>
