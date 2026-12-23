<script setup lang="ts">
import { computed, type VNode } from "vue";

import type { DetailStatusTone } from "../types/detail";
import { calloutView } from "./callout";

/**
 * The one tinted callout: a note that stands apart from the flat page
 * because the reader should see it — an answer that has arrived ("Budet ditt
 * er akseptert"), what a mode is for ("Velg maskinene du vil by på"), an
 * offer the page makes, a signpost to another page. With the progress tracker
 * (DetailTracker) it is the only box the flat layout allows outside a list.
 *
 *   <Callout tone="ok" :title="t('bids.detail.acceptedTitle')">
 *     {{ t("bids.detail.acceptedBody", { amount }) }}
 *   </Callout>
 *
 *   <Callout tone="neutral" icon="pi pi-key" role="note">
 *     {{ t("companyAccess.hint.contacts") }}
 *     <template #action>
 *       <RouterLink class="font-normal text-accent hover:underline" :to="…">{{ t("companyAccess.hint.link") }}</RouterLink>
 *     </template>
 *   </Callout>
 *
 * - `tone` is the status pair's pale tint with its dark text: `info` (the
 *   default) to inform, `ok` good news, `warn` something the reader must do,
 *   `danger` something that failed; `neutral` (sunken, grey) a quiet hint.
 * - `icon`: the tone's own by default; a PrimeIcons class to say more
 *   precisely what this is; `false` for none.
 * - `title` is one short bold line; the default slot is the body, one or two
 *   sentences. `#action` holds at most one or two small controls (a link, a
 *   `size="small"` Button); it sits beside the text when there is room and
 *   under it when not.
 * - A callout that appears in answer to something the reader did should be
 *   announced: pass `role="status"` (attrs go to the root).
 *
 * Don't: nest one in a card, stack several, use it for a form error (that is
 * OpenVue `Message` / the field's own error) or a page's empty state
 * (EmptyState), or box a section with it.
 */
const props = withDefaults(defineProps<{
    tone?: DetailStatusTone
    title?: string
    icon?: string | false
}>(), {
    tone: "info",
    title: undefined,
    icon: undefined
});

const slots = defineSlots<{
    default?: () => VNode[]
    action?: () => VNode[]
}>();

const view = computed(() => calloutView(props.tone, props.icon));
</script>

<template>
  <div
    class="flex min-w-0 items-start gap-2.5 rounded-control px-3.5 py-3 text-sm"
    :class="view.surface"
    data-callout
    :data-tone="tone"
  >
    <span
      v-if="view.icon"
      aria-hidden="true"
      class="flex h-5 shrink-0 items-center"
      data-arrive-mark
    >
      <i
        class="text-[15px]"
        :class="view.icon"
      />
    </span>
    <div class="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-3.5">
      <div class="grid min-w-0 flex-[1_1_16rem] gap-0.5">
        <p
          v-if="title"
          class="font-semibold"
        >
          {{ title }}
        </p>
        <div
          v-if="slots.default"
          class="min-w-0"
        >
          <slot />
        </div>
      </div>
      <!-- The negative margin lets a small button (32px) sit on the text's
           20px line: without it the row grew to the button's height and the
           centred text dropped below the icon, which stays on the first line.
           Wrapped under the text, gap-y-3.5 less the margin is the 8px gap. -->
      <div
        v-if="slots.action"
        class="-my-1.5 flex max-w-full flex-wrap items-center gap-2"
      >
        <slot name="action" />
      </div>
    </div>
  </div>
</template>
