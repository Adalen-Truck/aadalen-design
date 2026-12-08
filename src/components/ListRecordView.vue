<script setup lang="ts">
import { computed, nextTick, provide, useTemplateRef, watch, type VNode } from "vue";
import { onBeforeRouteLeave, onBeforeRouteUpdate, RouterView, useRoute, useRouter, type RouteLocationNormalized, type RouteLocationRaw } from "vue-router";
import { useIsMobile } from "../composables/useIsMobile";
import { createRecordGuards, RECORD_GUARDS } from "./record-frame";
import RecordDrawer from "./RecordDrawer.vue";

/**
 * A list whose records open over it on a computer and as their own page on a
 * phone, with the address following: the router, not the component, says
 * which record is open.
 *
 * The route pattern: the record's route is a CHILD of the list's.
 *
 *   { path: "/avvik", name: "avvik", component: AvvikPage, children: [
 *       { path: ":id", name: "avvik-detalj", component: AvvikDetaljPage, props: true }
 *   ] }
 *
 * and the list page wraps its template in ListRecordView. Then
 *   - `/avvik/38` opens the list with record 38's drawer on a computer, and
 *     record 38's page on a phone; a row's link (DataTable's `row-to`) is the
 *     record's route, so ctrl-click, a bookmark and a shared link all work;
 *   - the list stays mounted under the drawer: its filters, its data and its
 *     scroll are as they were when the drawer closes; Back and Forward open
 *     and close the drawer;
 *   - «previous» and «next» replace the address (Back leaves the drawer, it
 *     does not crawl back through every record stepped past) and follow
 *     `order`, the ids as the list shows them;
 *   - «Open as page» is the same address with `?<pageQuery>=1`: the record
 *     replaces the list, as on a phone;
 *   - on a phone the list is replaced by the record's page and comes back at
 *     the scroll it had;
 *   - focus returns to the row of the last record shown (its link to the
 *     record), so the reader carries on down the list from there.
 *
 * Unsaved changes: a record view calls `onBeforeRecordLeave` and is asked
 * before any navigation that would leave it: closing, stepping, a row, Back,
 * switching between drawer and page.
 */
const props = withDefaults(defineProps<{
    /** The list route's name: where closing the drawer goes. */
    listRoute: string
    /** The record route's parameter. */
    param?: string
    /** The records' ids in the order the list shows them, for «previous» and «next». */
    order?: readonly (string | number)[]
    /** The query parameter that shows the record as a page on a computer. */
    pageQuery?: string
    /** The drawer's width (RecordDrawer). */
    width?: string
}>(), {
    param: "id",
    order: () => [],
    pageQuery: "page",
    width: undefined
});

defineSlots<{
    /** The list page. `recordId` is the open record's, for the list to mark its row. */
    default(props: { recordId: string | undefined }): unknown
}>();

const route = useRoute();
const router = useRouter();
const isMobile = useIsMobile();

const idOf = (location: Pick<RouteLocationNormalized, "params">): string | undefined => {
    const value = location.params[props.param];
    return Array.isArray(value) ? value[0] : value || undefined;
};
const asPageAt = (location: Pick<RouteLocationNormalized, "params" | "query">): boolean =>
    idOf(location) !== undefined && (isMobile.value || location.query[props.pageQuery] !== undefined);

const recordId = computed(() => idOf(route));
const asPage = computed(() => asPageAt(route));
const inDrawer = computed(() => recordId.value !== undefined && !asPage.value);

// ── Steps ──────────────────────────────────────────────────────────────────
const index = computed(() => props.order.findIndex(id => String(id) === recordId.value));
const position = computed(() => (index.value < 0 ? undefined : { index: index.value + 1, total: props.order.length }));
function step (delta: number): void {
    const id = props.order[index.value + delta];
    if (id === undefined) return;
    void router.replace({ params: { ...route.params, [props.param]: String(id) }, query: route.query, hash: route.hash });
}

// ── Addresses ──────────────────────────────────────────────────────────────
const listTo = computed<RouteLocationRaw>(() => {
    const params = { ...route.params };
    delete params[props.param];
    const query = { ...route.query };
    delete query[props.pageQuery];
    return { name: props.listRoute, params, query };
});
const pageTo = computed<RouteLocationRaw>(() => ({ path: route.path, query: { ...route.query, [props.pageQuery]: "1" } }));

/** Closing goes back when the list is the entry before (it usually is), so history does not grow. */
function close (): void {
    const back = router.options.history.state.back;
    if (typeof back === "string" && back === router.resolve(listTo.value).fullPath) router.back();
    else void router.push(listTo.value);
}

// ── Unsaved changes: the router asks, whichever way the record is left ──────
const guards = createRecordGuards(true);
provide(RECORD_GUARDS, guards);
onBeforeRouteUpdate((to, from) => {
    if (idOf(from) === undefined) return true;
    if (idOf(to) === idOf(from) && asPageAt(to) === asPageAt(from)) return true;
    return guards.check();
});
onBeforeRouteLeave((_to, from) => (idOf(from) === undefined ? true : guards.check()));

// ── Focus back to the row ──────────────────────────────────────────────────
const listRoot = useTemplateRef<HTMLElement>("listRoot");
let lastRecordPath: string | undefined;
watch(recordId, id => {
    if (id !== undefined) lastRecordPath = router.resolve({ params: route.params, query: {} }).path;
}, { immediate: true });
function rowOfLastRecord (): HTMLElement | null {
    if (!lastRecordPath || !listRoot.value) return null;
    const links = [...listRoot.value.querySelectorAll<HTMLAnchorElement>("a[href]")]
        .filter(link => new URL(link.href, window.location.href).pathname === lastRecordPath);
    return links.find(link => link.matches("[data-row-open]")) ?? links[0] ?? null;
}

// ── The record during the drawer's exit ────────────────────────────────────
// Closing changes the address first; the record keeps its place in the panel
// while it slides away, instead of the panel leaving empty. Plain variables,
// not refs: they are written while rendering, and read only once the address
// has moved on.
let held: VNode | undefined;
let heldKey: string | undefined;
function inPanel (component: VNode | undefined): VNode | undefined {
    if (asPage.value) {
        held = undefined;
        return undefined;
    }
    if (component && inDrawer.value) {
        held = component;
        heldKey = recordId.value;
        return component;
    }
    return held;
}
function release (): void {
    held = undefined;
    heldKey = undefined;
}

// ── A phone: the list comes back where it was ──────────────────────────────
let listScroll = 0;
watch(asPage, (now, before) => {
    if (now && !before) {
        listScroll = window.scrollY;
        void nextTick(() => window.scrollTo(0, 0));
    } else if (!now && before) {
        void nextTick(() => window.scrollTo(0, listScroll));
    }
}, { flush: "pre" });
</script>

<template>
  <RouterView
    v-if="asPage"
    v-slot="{ Component }"
  >
    <component
      :is="Component"
      v-if="Component"
      :key="recordId"
    />
  </RouterView>
  <!-- `contents`: the wrapper is there to find the rows, not to lay them out. -->
  <div
    v-else
    ref="listRoot"
    class="contents"
    data-record-list
  >
    <slot :record-id="recordId" />
  </div>
  <RecordDrawer
    v-if="!isMobile"
    :has-next="index >= 0 && index < order.length - 1"
    :has-previous="index > 0"
    :open="inDrawer"
    :page-to="pageTo"
    :position="position"
    :record-key="recordId"
    :return-focus="rowOfLastRecord"
    :width="width"
    @closed="release"
    @next="step(1)"
    @previous="step(-1)"
    @update:open="value => value || close()"
  >
    <RouterView v-slot="{ Component }">
      <component
        :is="inPanel(Component)"
        v-if="inPanel(Component)"
        :key="heldKey"
      />
    </RouterView>
  </RecordDrawer>
</template>
