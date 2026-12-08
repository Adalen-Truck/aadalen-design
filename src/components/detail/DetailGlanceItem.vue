<script setup lang="ts">
import { inject } from "vue";
import { DETAIL_GLANCE_CARD_FALLBACK, DETAIL_GLANCE_VARIANT, GLANCE_CARD_CLASS, GLANCE_ICON_CLASS, type DetailGlanceTone } from "./glance-tone";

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
</script>

<template>
  <!-- A card (DetailGlance variant="cards"): the tone tints the card, and its
       label and figure take the tone's colour, as TryggJobb's summaries. -->
  <div
    v-if="variant === 'cards'"
    class="flex min-w-0 flex-col rounded-card border px-4 py-3"
    :class="GLANCE_CARD_CLASS[tone]"
  >
    <dt
      class="mb-1 flex items-center gap-1.5 text-[13px]"
      :class="tone === 'neutral' || tone === 'accent' ? 'text-text-2' : ''"
    >
      <i
        v-if="icon"
        aria-hidden="true"
        class="shrink-0 text-[12px]"
        :class="tone === 'neutral' || tone === 'accent' ? [icon, GLANCE_ICON_CLASS[tone]] : icon"
      />
      <slot name="label">
        {{ label }}
      </slot>
    </dt>
    <dd class="min-w-0">
      <span
        class="block truncate font-display text-xl font-semibold tabular-nums"
        :class="muted ? 'text-text-3' : (tone === 'neutral' || tone === 'accent' ? 'text-text' : '')"
        :title="value === undefined ? undefined : String(value)"
      >
        <slot>{{ value }}</slot>
      </span>
      <span
        v-if="$slots.sub"
        class="mt-0.5 block truncate text-[12.5px]"
        :class="tone === 'neutral' || tone === 'accent' ? 'text-text-3' : 'opacity-80'"
      ><slot name="sub" /></span>
    </dd>
  </div>
  <div v-else>
    <dt class="mb-[5px] flex items-center gap-1.5 text-[12.5px] text-text-3">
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
        class="block truncate font-display text-[17px] font-semibold tabular-nums"
        :class="muted ? 'text-text-3' : 'text-text'"
        :title="value === undefined ? undefined : String(value)"
      >
        <slot>{{ value }}</slot>
      </span>
      <span
        v-if="$slots.sub"
        class="mt-[3px] block truncate text-[13px] text-text-3"
      ><slot name="sub" /></span>
    </dd>
  </div>
</template>
