<script setup lang="ts" generic="TData extends RowData = RowData">
/**
 * The list shell: search, filters, the table or card list, pagination and the
 * loading / error / empty states around them.
 *
 * ── Filters ──────────────────────────────────────────────────────────────
 * Three tiers, so the filter row never has to hold more than fits:
 *
 * 1. Primary, declarative — `:filters` + `v-model:filter-values`. DataTable
 *    draws each one: a Select in the desktop row, a pill + picker sheet in the
 *    phone's sticky header. The pill reads "Status" while unset and
 *    "Status: Aktiv" once set. `""`, `null` and `undefined` all mean "not set"
 *    (use `""` for your "Alle"; a sentinel like "all" counts as a filter).
 * 2. Primary, page-drawn — `#filters`. Rendered in the desktop row and pinned
 *    in the phone header, so keep it chip-like (FilterChips, a segmented
 *    control): one row, no inputs. Scoped `{ query }` on desktop.
 * 3. Secondary — `#more-filters`. Out of the row: behind a "Flere filtre (n)"
 *    button that opens a popover on desktop, and a pill that opens a
 *    BottomSheet on a phone. Ranges and anything else wider than a chip go
 *    here (FilterRange from this package is built for it). n is
 *    `more-filters-count`, or else the `active-filters` flagged `secondary`.
 *
 * Every active filter shows as a removable chip under the filter row — the
 * declarative ones automatically, the page's own through `active-filters`
 * (`{ key, label: "Årsmodell: 2015–2020", secondary? }`) — followed by one
 * "Nullstill filtre". A page filter the row already shows (a lit chip in
 * `#filters`) is reported with `inFilterRow: true`: it counts as a filter,
 * but gets no second chip. Removing a declarative chip clears it through
 * `update:filterValues`; removing a page chip emits `remove-filter` with its
 * key. "Nullstill filtre" (in the chip row, the more-filters panel and the
 * empty state) clears the declarative filters and emits `reset-filters`, on
 * which the page clears the ones it owns. The search is not a filter: it is
 * left alone by the reset.
 *
 *   <DataTable
 *     v-model:filter-values="filterValues"     // { status: "", location: "" }
 *     :filters="[statusFilter, locationFilter]"
 *     :active-filters="rangeChips"             // secondary: true on each
 *     @remove-filter="clearRange"
 *     @reset-filters="clearRanges"
 *     …
 *   >
 *     <template #more-filters>
 *       <FilterRange v-model:from="yearMin" v-model:to="yearMax" :label="t('…yearRange')" />
 *       <FilterRange v-model:from="priceMin" v-model:to="priceMax" :label="t('…priceRange')" />
 *     </template>
 *   </DataTable>
 *
 * ── Empty states ─────────────────────────────────────────────────────────
 * With no rows and nothing narrowing the list, the full EmptyState, framed in
 * the list's slot: `empty-message` is its title ("Ingen bud ennå" — a phrase,
 * not the instructions), `empty-description` the one sentence of help,
 * `empty-icon` the icon and `#empty-action` the one action. With no rows while
 * a search or filter is active, the quiet variant instead: one line
 * (`no-results-message`, else the app's "no matches") and the way out —
 * "Nullstill filtre" while a filter is set, else "Tøm søket". DataTable knows a
 * filter is set from its own filters, `active-filters` and
 * `more-filters-count`; a page filter it is not told about cannot make the
 * state quiet, so report every chip the page owns through `active-filters`.
 *
 * A list that has never had anything in it (useFirstUse: loaded, empty, never
 * searched or filtered) drops DataTable's own controls — the search, the
 * filter Selects and pills, "Flere filtre", the view toggle — because they
 * have nothing to act on. Its create action moves into the empty state as its
 * one action, unless the page gives `#empty-action`. The page's `#filters`
 * and `#mobile-actions` are the page's to hide (a `#filters` slot can be tabs
 * between distinct lists, which must stay): pages use useFirstUse for that.
 */
import { computed, getCurrentInstance, ref, type Component, type Ref, unref, useSlots, watch } from "vue";
import Button from "openvue/button";
import Skeleton from "openvue/skeleton";

import Select from "openvue/select";

import { RouterLink, useRouter, type RouteLocationRaw } from "vue-router";
import { matchesSearch } from "../search";
import { isRowControlClick } from "./data-table-row";
import ActiveFilterChips from "./ActiveFilterChips.vue";
import EmptyState from "./EmptyState.vue";
import ListToolbar from "./ListToolbar.vue";
import MobileListHeader from "./MobileListHeader.vue";
import MoreFiltersControl from "./MoreFiltersControl.vue";
import OptionPickerSheet from "./OptionPickerSheet.vue";
import ListPager from "./ListPager.vue";
import { useFirstUse } from "../composables/useFirstUse";
import { useIsMobile } from "../composables/useIsMobile";
import { useUiLabels } from "../labels";
import {
    activeFilterChips, clearedFilterValues, clearedValue, filterValue, singleValue, isFilterActive,
    filterSummary, moreFiltersActiveCount, visibleFilterOptions, withFilter,
    type ActiveFilterChip, type DataTableActiveFilter, type DataTableFilter, type FilterValue
} from "./data-table-filters";
import { cardListClass, extractStatusCode, resolveErrorCopy, type CardColumns, type CardGap } from "./data-table-state";
import ListRowSkeleton from "./list/ListRowSkeleton.vue";
import {
    FlexRender,
    useTable,
    type RowData
} from "@tanstack/vue-table";
import { dataTableFeatures, type DataTableColumnDef } from "./data-table-columns";

import type { DataTableViewMode } from "../types/data-table";

export type { DataTableActiveFilter, DataTableFilter };

type LiveQueryResult<T> = {
    data: Ref<T[] | undefined>
    isLoading: Ref<boolean>
    isError: Ref<boolean>
    status: Ref<unknown>
    /** The thrown query error, when available — used to derive the HTTP status
     *  code (e.g. 403) that drives the permission-denied message. */
    error?: Ref<unknown>
};

type Props = {
    useLiveQuery?: LiveQueryResult<TData>
    rows?: TData[]
    isLoading?: boolean | Ref<boolean>
    isError?: boolean | Ref<boolean>
    status?: unknown | Ref<unknown>
    /** The thrown query/fetch error. Preferred over `status` for deriving the
     *  HTTP status code (e.g. 403 → permission-denied copy). */
    error?: unknown | Ref<unknown>
    columns: DataTableColumnDef<TData>[]
    emptyMessage?: string
    emptyDescription?: string
    emptyIcon?: string
    errorMessage?: string
    forbiddenMessage?: string
    /** Label for the retry button shown in the error state. */
    retryLabel?: string
    /**
     * Makes each row open something. The row stays a table row (a screen reader
     * reads its cells under their column headings); a real button in its last
     * cell, named by `rowLabel`, opens it from the keyboard, and a click
     * anywhere on the row opens it with a mouse or a finger.
     */
    onRowClick?: (row: TData) => void
    /**
     * Where a row leads, for a row that opens a page (0.14.1). The open control in
     * its last cell is then a real link, so ctrl-, cmd- and middle-click open the
     * record in a new tab, and a click anywhere else on the row navigates there.
     * A row's own links, buttons and fields stay theirs either way.
     */
    rowTo?: (row: TData) => RouteLocationRaw
    /**
     * What a row is called, for its open button's accessible name («Åpne Ola
     * Nordmann»). Defaults to the first column's text.
     */
    rowLabel?: (row: TData) => string
    /**
     * The row whose record is open (by `rowKey`, by default the row's `id`):
     * marked as the current one, for a list whose records open over it
     * (ListRecordView's `recordId`).
     */
    activeRowKey?: string | number
    search?: string
    searchPlaceholder?: string
    searchKeys?: (keyof TData)[]
    searchPredicate?: (row: TData, query: string) => boolean
    collection?: unknown
    createLabel?: string
    createModal?: Component
    createModalProps?: Record<string, unknown>
    defaultView?: DataTableViewMode
    viewMode?: DataTableViewMode
    cardOnly?: boolean
    /** @deprecated card-on-mobile is now the default when a #card slot exists. */
    cardOnlyMobile?: boolean
    /** Opt out of the automatic card-on-mobile behaviour (render the table instead). */
    tableOnMobile?: boolean
    /**
     * Card mode's columns. 1, the default, is the app's list: full-width
     * ListRowCards in a `ul`, one per `li`. More than one is a tile grid,
     * which the flat layout is retiring (one column on a phone regardless).
     */
    cardColumns?: CardColumns
    /**
     * Space between cards, in Tailwind steps: 2 (8px) — the default for the
     * one-column list, which then reads as one list rather than separate
     * blocks — or 4 (16px), the default for tiles.
     */
    cardGap?: CardGap
    /** Page title — rendered in the sticky mobile header (desktop title stays in PageLayout). */
    title?: string
    subtitle?: string
    /** Declarative filters: Selects on desktop, chips / picker sheet on mobile. */
    filters?: DataTableFilter[]
    filterValues?: Record<string, string | string[]>
    /**
     * Filters the page owns (its `#filters` / `#more-filters` controls), as
     * removable chips. Flag the `#more-filters` ones `secondary` and they are
     * counted into "Flere filtre (n)".
     */
    activeFilters?: DataTableActiveFilter[]
    /** The n in "Flere filtre (n)", when the page counts it itself. */
    moreFiltersCount?: number
    /** Name of the more-filters control; "Flere filtre" (or "Filtre" alone in the row). */
    moreFiltersLabel?: string
    /** The quiet empty state's line while a search or filter matches nothing. */
    noResultsMessage?: string
    /** i18n-able labels for the mobile filter sheet + search. */
    searchLabel?: string
    applyLabel?: string
    clearLabel?: string
    rowKey?: (row: TData) => string | number
    page?: number
    totalPages?: number
    total?: number
    pageSize?: number
    /** Localised page context for the pagination strip, e.g. "Side 2 av 7". */
    pageLabel?: string
    serverSearch?: boolean
    /** No search box: a short list (the roles) a glance reads faster than a search. */
    hideSearch?: boolean
    /** How many rows there are, worded ("124 kommandoer"): shown before the search. */
    countLabel?: string
    /**
     * Opt into a status-first leading column. Return a health tone per row and
     * the table shows a colored marker as the first column — realizing the
     * "status-first" hierarchy. Provide a `status-cell` slot for richer markers.
     *
     * Return `{ tone, label }` to name the status («Forfalt»): the marker is
     * colour only, so the label is what a screen reader hears and what a
     * pointer's tooltip shows. A bare tone draws the marker for the eye alone;
     * then the row must say its status in words somewhere else.
     */
    statusAccessor?: (row: TData) => StatusTone | { tone: StatusTone; label: string }
    /**
     * Opt into grouped rows on the desktop table: return a group label per row
     * (e.g. a formatted date) and a full-width sunken header row is inserted
     * whenever the label changes between consecutive rows. Rows must already be
     * sorted so equal labels are adjacent. Mobile card lists are unaffected.
     */
    rowGroupLabel?: (row: TData) => string
};

type StatusTone = "ok" | "warn" | "info" | "danger" | "neutral";

// The status marks: brand red is the logo's alone.
const STATUS_DOT_COLOR: Record<StatusTone, string> = {
    ok: "var(--color-status-ok-mark)",
    warn: "var(--color-status-warn-mark)",
    info: "var(--color-status-info-mark)",
    danger: "var(--color-status-danger-mark)",
    neutral: "var(--color-border)"
};

const props = defineProps<Props>();

const emit = defineEmits<{
    (event: "update:search", value: string): void
    (event: "update:viewMode", value: DataTableViewMode): void
    (event: "update:page", value: number): void
    (event: "update:filterValues", value: Record<string, string | string[]>): void
    /** "Nullstill filtre": clear the filters the page owns (DataTable clears its own). */
    (event: "resetFilters"): void
    /** A page-owned active-filter chip was removed; the key it was given. */
    (event: "removeFilter", key: string): void
    (event: "retry"): void
}>();

const isMobile = useIsMobile();

const slots = useSlots();
const uiLabels = useUiLabels();

const internalSearch = ref("");

const searchValue = computed({
    get: () => props.search ?? internalSearch.value,
    set: (value: string) => {
        internalSearch.value = value;
        emit("update:search", value);
    }
});

const internalViewMode = ref<DataTableViewMode>(props.defaultView ?? "table");
const viewMode = computed({
    get: () => props.viewMode ?? internalViewMode.value,
    set: value => {
        if (props.viewMode === undefined) {
            internalViewMode.value = value;
        }
        emit("update:viewMode", value);
    }
});

const showCardView = computed(() => Boolean(slots.card));
const showViewToggle = computed(() => showCardView.value && !props.cardOnly);

// Card-on-mobile is the default whenever a #card slot exists (unless opted out).
// `cardOnlyMobile` is kept as a backward-compatible alias.
const forceCardOnMobile = computed(() => showCardView.value && !props.tableOnMobile);

// ── Declarative filters ──────────────────────────────────────────────────────
// Pure helpers live in ./data-table-filters (unit-tested); these thin wrappers
// bind the current `filterValues`. DataTable only surfaces controls + emits state.
const hasFilters = computed(() => (props.filters?.length ?? 0) > 0);

const filterValueFor = (key: string) => filterValue(props.filterValues, key);
const optionsFor = (filter: DataTableFilter) => visibleFilterOptions(filter, props.filterValues);
const singleValueFor = (key: string) => singleValue(props.filterValues, key);
const summaryFor = (filter: DataTableFilter) => filterSummary(props.filterValues, filter);
const activeFor = (filter: DataTableFilter) => isFilterActive(props.filterValues, filter);

function setFilter (key: string, value: FilterValue): void {
    emit("update:filterValues", withFilter(props.filterValues, key, value));
}

// ── Secondary filters, active chips, reset ───────────────────────────────────
const hasMoreFilters = computed(() => Boolean(slots["more-filters"]));
const moreFiltersCount = computed(() => moreFiltersActiveCount(props.moreFiltersCount, props.activeFilters));
// "Flere filtre" only reads right beside other filters; alone it is "Filtre".
const moreFiltersName = computed(() => props.moreFiltersLabel
    ?? (hasFilters.value || slots.filters ? uiLabels.value.moreFilters : uiLabels.value.filters));

const filterChips = computed(() => activeFilterChips(props.filters, props.filterValues, props.activeFilters));
const hasActiveFilters = computed(() => filterChips.value.length > 0 || moreFiltersCount.value > 0);
/** The chips under the row: every filter in force but those the row itself shows lit. */
const rowChips = computed(() => filterChips.value.filter(chip => !chip.inFilterRow));

function resetFilters (): void {
    if (hasFilters.value) {
        emit("update:filterValues", clearedFilterValues(props.filters, props.filterValues));
    }
    emit("resetFilters");
}

function removeFilterChip (chip: ActiveFilterChip): void {
    if (chip.source === "page") {
        emit("removeFilter", chip.key);
        return;
    }
    const filter = props.filters?.find(candidate => candidate.key === chip.key);
    if (filter) setFilter(filter.key, clearedValue(filter));
}

// Open state for the currently-open picker sheet, keyed by filter key.
const openFilterSheet = ref<string | null>(null);
const cardGridClass = computed(() => cardListClass(props.cardColumns, props.cardGap));

watch(showCardView, next => {
    if (!next && viewMode.value !== "table") {
        viewMode.value = "table";
    }
});

const tableData = computed(() => props.rows ?? props.useLiveQuery?.data.value ?? []);
const isLoading = computed(() => (props.isLoading !== undefined
    ? unref(props.isLoading)
    : (props.useLiveQuery?.isLoading.value ?? false)));
const isError = computed(() => (props.isError !== undefined
    ? unref(props.isError)
    : (props.useLiveQuery?.isError.value ?? false)));
const statusValue = computed(() => (props.status !== undefined
    ? unref(props.status)
    : (props.useLiveQuery?.status.value ?? null)));
// Prefer the actual error object (carries the HTTP status) over the query's
// lifecycle status string. Fall back to `status` for back-compat with callers
// that still pass a numeric/error-shaped `status`.
const errorValue = computed(() => {
    const fromProp = props.error !== undefined ? unref(props.error) : undefined;
    const fromLiveQuery = props.useLiveQuery?.error?.value;
    return fromProp ?? fromLiveQuery ?? statusValue.value;
});
const isClickable = computed(() => Boolean(props.onRowClick || props.rowTo));
const router = useRouter();

// A retry affordance only makes sense when the consumer wired an `@retry`
// handler; detect it on the current instance's vnode props.
const instance = getCurrentInstance();
const hasRetryListener = computed(() => Boolean(instance?.vnode.props?.onRetry));

function onRetry (): void {
    emit("retry");
}

const showStatusColumn = computed(() => Boolean(props.statusAccessor) || Boolean(slots["status-cell"]));

function rowStatus (row: TData): { tone: StatusTone; label?: string } {
    const status = props.statusAccessor?.(row) ?? "neutral";
    return typeof status === "string" ? { tone: status } : status;
}

function statusDotColor (row: TData): string {
    return STATUS_DOT_COLOR[rowStatus(row).tone];
}

/** A row's name for its open button: `rowLabel`, or its first column's text. */
function rowName (row: { original: TData; getAllCells: () => Array<{ getValue: () => unknown }> }): string {
    return props.rowLabel?.(row.original) ?? renderCellValue(row.getAllCells()[0]?.getValue());
}

/** Group label for the row at `index`, or undefined when it continues the previous group. */
function groupLabelAt (rows: Array<{ original: TData }>, index: number): string | undefined {
    if (!props.rowGroupLabel) return undefined;
    const row = rows[index];
    if (!row) return undefined;
    const label = props.rowGroupLabel(row.original);
    const previous = rows[index - 1];
    if (previous && props.rowGroupLabel(previous.original) === label) return undefined;
    return label;
}

/** Columns the desktop table renders, for full-width group header rows. */
const desktopColumnCount = computed(() =>
    props.columns.length + (showStatusColumn.value ? 1 : 0) + (isClickable.value ? 1 : 0));

function isRecord (value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

const isServerPaginated = computed(() => props.page !== undefined && props.totalPages !== undefined);

/**
 * A server-paginated table only holds one page, so a client-side filter over it
 * would silently hide matches that live on other pages — the user reads "no
 * results" and concludes the record does not exist. Such a table can only be
 * searched when the consumer feeds the term back to the server (`server-search`,
 * or a bound `search` prop it forwards to its query). When neither is present the
 * box would do nothing, so it is not rendered at all.
 */
const isSearchable = computed(() => !props.hideSearch
    && (!isServerPaginated.value || props.serverSearch === true || props.search !== undefined));

const filteredData = computed(() => {
    if (isServerPaginated.value || props.serverSearch) {
        return tableData.value;
    }

    const query = searchValue.value.trim().toLowerCase();
    if (!query) {
        return tableData.value;
    }

    if (props.searchPredicate) {
        return tableData.value.filter(row => props.searchPredicate?.(row, query));
    }

    const keys = props.searchKeys ?? [];

    // Word by word, as every search in the app matches (see ../search.ts).
    return tableData.value.filter(row => {
        if (!isRecord(row)) {
            return matchesSearch([row], query);
        }

        return matchesSearch(keys.length ? keys.map(key => row[key]) : Object.values(row), query);
    });
});

function goToPage (p: number) {
    emit("update:page", p);
}

/** Used only when the page has not supplied its own `pageLabel`. */
const defaultPageLabel = computed(() => uiLabels.value.pageContext(props.page ?? 1, props.totalPages ?? 1, props.total));

const hasRows = computed(() => filteredData.value.length > 0);

// ── Empty states ─────────────────────────────────────────────────────────────
// "Nothing matches" and "nothing exists" are different situations: the first is
// routine while typing and has a one-tap way out, so it gets the quiet variant.
const isSearching = computed(() => isSearchable.value && searchValue.value.trim() !== "");
const showNoMatches = computed(() => !hasRows.value && (hasActiveFilters.value || isSearching.value));
const noMatchesMessage = computed(() => props.noResultsMessage
    ?? (hasActiveFilters.value ? uiLabels.value.noMatches : uiLabels.value.noSearchMatches));
const noMatchesAction = computed(() => (hasActiveFilters.value
    ? uiLabels.value.resetFilters
    : uiLabels.value.clearSearch));

function onNoMatchesAction (): void {
    if (hasActiveFilters.value) {
        resetFilters();
        return;
    }
    searchValue.value = "";
}

// Nothing here yet, and never narrowed: the list's own controls step aside.
const isFirstUse = useFirstUse(() => ({
    isLoading: isLoading.value,
    isError: isError.value,
    isEmpty: !hasRows.value,
    isNarrowed: hasActiveFilters.value || isSearching.value
}));

const statusCode = computed<number | null>(() => extractStatusCode(errorValue.value));

const table = useTable({
    features: dataTableFeatures,
    get data () {
        return filteredData.value;
    },
    columns: props.columns,
    // TanStack's own default cell is `renderValue()?.toString()`, which prints
    // a boolean as "true"/"false" in English. A column without a `cell` of its
    // own gets the localised rendering instead.
    defaultColumn: {
        cell: info => renderCellValue(info.getValue())
    }
});

const emptyStateMessage = computed(() => props.emptyMessage ?? uiLabels.value.noData);
const errorCopy = computed(() => resolveErrorCopy({
    statusCode: statusCode.value,
    errorMessage: props.errorMessage ?? uiLabels.value.loadError,
    forbiddenMessage: props.forbiddenMessage ?? uiLabels.value.forbidden
}));
const errorStateMessage = computed(() => errorCopy.value.title);
const errorStateDescription = computed(() => errorCopy.value.description);

const createLabel = computed(() => props.createLabel ?? uiLabels.value.create);
const hasCreateSlot = computed(() => Boolean(slots.create));
const hasCreateModalSlot = computed(() => Boolean(slots["create-modal"]));
// A page opts into the create affordance either by handing the table a collection
// (vue-db pages) or by supplying the control/modal itself. Gating on `collection`
// alone silently dropped the button AND the `#create-modal` slot on server-paginated
// pages that passed both — the feature looked implemented and did not exist.
const canCreate = computed(() =>
    props.collection !== undefined
    || props.createModal !== undefined
    || hasCreateSlot.value
    || hasCreateModalSlot.value
);
const isCreateOpen = ref(false);

// On first use the create action is the empty state's one action instead —
// unless the page supplies its own, which then stands alone.
const createInEmptyState = computed(() => isFirstUse.value && canCreate.value && !slots["empty-action"]);
const hasEmptyAction = computed(() => Boolean(slots["empty-action"]) || createInEmptyState.value);

// The controls DataTable owns; on first use they have nothing to act on.
const hasOwnControls = computed(() => !isFirstUse.value && (hasFilters.value
    || hasMoreFilters.value
    || isSearchable.value
    || showViewToggle.value
    || canCreate.value
    || Boolean(props.countLabel)));

const hasDesktopToolbar = computed(() => Boolean(slots.filters) || hasOwnControls.value);
const toolbarFilters = computed(() => (isFirstUse.value ? [] : props.filters ?? []));

function openCreate (): void {
    isCreateOpen.value = true;
}

function closeCreate (): void {
    isCreateOpen.value = false;
}

function renderCellValue (value: unknown): string {
    if (value === null || value === undefined) {
        return "";
    }
    if (typeof value === "boolean") {
        return value ? uiLabels.value.yes : uiLabels.value.no;
    }
    return String(value);
}

function handleRowClick (row: TData): void {
    if (props.rowTo) {
        void router?.push(props.rowTo(row));
        return;
    }
    props.onRowClick?.(row);
}

/**
 * A click on the row itself. A click that lands on one of the row's own controls
 * (a link, a button, a checkbox, a field) is that control's, and a click that ends
 * a text selection is the reader copying, not opening. With `rowTo`, ctrl-, cmd-,
 * shift- and middle-click open the row in a new tab, as its link would.
 */
function onRowEvent (event: MouseEvent, row: TData): void {
    if (!isClickable.value || isRowControlClick(event)) return;
    const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1;
    if (props.rowTo && newTab) {
        const href = router?.resolve(props.rowTo(row)).href;
        if (href) window.open(href, "_blank", "noopener");
        return;
    }
    if (event.button !== 0) return;
    handleRowClick(row);
}

/** The row whose record is open (`activeRowKey`). */
function isActiveRow (row: TData, index: number): boolean {
    return props.activeRowKey !== undefined && String(getRowKey(row, index)) === String(props.activeRowKey);
}

function colKey (col: DataTableColumnDef<TData>, index: number): string {
    if (typeof col.id === "string") return col.id;
    if (typeof col.header === "string") return col.header;
    return String(index);
}

function getRowKey (row: TData, index: number): string | number {
    if (props.rowKey) {
        return props.rowKey(row);
    }
    if (isRecord(row) && "id" in row) {
        const value = row.id;
        if (typeof value === "string" || typeof value === "number") {
            return value;
        }
    }
    return index;
}
</script>

<template>
  <!-- grid-cols-[minmax(0,1fr)]: the desktop table sits in an `overflow-auto`
       wrapper, but an implicit `auto` track sizes to that wrapper's min-content,
       so a wide table would widen this grid and scroll the page instead of the
       wrapper. See the same note in PageLayout. -->
  <div class="grid grid-cols-[minmax(0,1fr)] gap-4">
    <!-- ── Mobile sticky header (≤760px): title + compact search + filter chips/sheets ── -->
    <MobileListHeader
      v-if="isMobile && (title || hasFilters || hasMoreFilters)"
      class="-mt-6 -mx-4"
      :search="searchValue"
      :search-label="searchLabel"
      :search-placeholder="searchPlaceholder"
      :searchable="isSearchable && !isFirstUse"
      :title="title ?? ''"
      @update:search="searchValue = $event"
    >
      <template
        v-if="$slots['mobile-actions'] || (canCreate && !hasCreateSlot && !isFirstUse)"
        #actions
      >
        <!-- Page-supplied primary action, or DataTable's own create button -->
        <slot
          v-if="$slots['mobile-actions']"
          name="mobile-actions"
          :open="openCreate"
        />
        <Button
          v-else
          :aria-label="createLabel"
          icon="pi pi-plus"
          rounded
          @click="openCreate"
        />
      </template>
      <!-- `#filters` is the page's own filter controls. It renders in the
           desktop toolbar AND here, so a page that carries chips of its own
           (counts a declarative filter cannot express) still gets them pinned
           rather than scrolling away with the list. Only chips belong here:
           the header is title, then search + create, then at most the chips —
           range inputs go in `#more-filters`, which gets a pill and a sheet. -->
      <template
        v-if="$slots.filters || (!isFirstUse && (hasFilters || hasMoreFilters))"
        #chips
      >
        <div class="flex flex-col gap-2">
          <slot name="filters" />
          <div
            v-if="!isFirstUse && (hasFilters || hasMoreFilters)"
            class="hide-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4"
          >
            <!-- First, so it never scrolls off behind the declarative pills. -->
            <MoreFiltersControl
              v-if="hasMoreFilters"
              :can-reset="hasActiveFilters"
              :count="moreFiltersCount"
              :label="moreFiltersName"
              mobile
              @reset="resetFilters"
            >
              <slot name="more-filters" />
            </MoreFiltersControl>
            <!-- Every filter is a chip that opens a picker sheet on tap. -->
            <button
              v-for="filter in filters"
              :key="filter.key"
              aria-haspopup="dialog"
              class="tap-press tap-target relative flex h-[34px] shrink-0 items-center gap-1.5 rounded-control border bg-paper px-[15px] text-meta font-semibold"
              :class="activeFor(filter)
                ? 'border-accent text-accent'
                : 'border-border text-text-2'"
              type="button"
              @click="openFilterSheet = filter.key"
            >
              {{ summaryFor(filter) }}
              <i
                aria-hidden="true"
                class="pi pi-chevron-down text-[10px]"
              />
            </button>
          </div>
        </div>
      </template>
    </MobileListHeader>

    <!-- ── Desktop header / toolbar (≥761px) ── -->
    <div
      v-if="!isMobile && $slots.header"
      class="flex flex-col gap-y-2 md:flex-row items-start justify-between"
    >
      <slot name="header" />
      <slot name="actions" />
    </div>
    <!-- One row, ListToolbar's: the filters wrap in a column of their own on
         the left, the search and the actions end it on the right. Nothing in
         it may refuse to shrink: the page's `#filters` box used to be
         `shrink-0`, took its full content width (1601px on the trade-in
         list), squeezed the search to 60px and scrolled the page sideways. -->
    <ListToolbar
      v-if="!isMobile && hasDesktopToolbar"
      align="end"
      :count="countLabel"
      :search="isSearchable && !isFirstUse ? searchValue : undefined"
      :search-label="searchLabel ?? uiLabels.search"
      :search-placeholder="searchPlaceholder ?? uiLabels.search"
      @update:search="searchValue = $event"
    >
      <div
        v-if="$slots.filters"
        class="flex min-w-0 max-w-full flex-wrap items-end gap-3"
      >
        <slot
          name="filters"
          :query="searchValue"
        />
      </div>
      <!-- Declarative filters → Select per filter on desktop. `show-clear`
           because the mobile picker sheet has always had a Clear action and
           the desktop Select had none: once set, a filter could not be
           unset. Clearing emits null, which is normalised to the empty
           string the filter model uses for "not filtered". -->
      <Select
        v-for="filter in toolbarFilters"
        :key="filter.key"
        class="w-48 max-w-full"
        :model-value="filter.multi ? undefined : singleValueFor(filter.key)"
        option-label="label"
        option-value="value"
        :options="optionsFor(filter)"
        :placeholder="filter.placeholder ?? filter.label"
        show-clear
        @update:model-value="setFilter(filter.key, $event ?? '')"
      >
        <!-- Closed, the control names its filter too — "Status: Aktiv", not
             a bare "Aktiv" that could belong to any of the Selects. -->
        <template #value="{ placeholder }">
          {{ activeFor(filter) ? summaryFor(filter) : placeholder }}
        </template>
        <!-- The count rides in the open list only; the closed control has no
             width to spare for it in a narrow filter row. -->
        <template #option="{ option }">
          <span class="flex min-w-0 flex-1 items-center justify-between gap-3">
            <span class="truncate">{{ option.label }}</span>
            <span
              v-if="option.count !== undefined"
              class="shrink-0 text-xs tabular-nums text-text-3"
            >{{ option.count }}</span>
          </span>
        </template>
      </Select>

      <MoreFiltersControl
        v-if="hasMoreFilters && !isFirstUse"
        :can-reset="hasActiveFilters"
        :count="moreFiltersCount"
        :label="moreFiltersName"
        @reset="resetFilters"
      >
        <slot name="more-filters" />
      </MoreFiltersControl>

      <template
        v-if="(showViewToggle || canCreate) && !isFirstUse"
        #actions
      >
        <div
          v-if="showViewToggle"
          class="flex rounded-control border border-border"
        >
          <button
            :aria-label="uiLabels.viewCards"
            :aria-pressed="viewMode === 'card'"
            class="tap-target relative flex h-9 w-9 items-center justify-center rounded-l-control transition-colors"
            :class="viewMode === 'card' ? 'bg-accent text-white' : 'bg-paper text-text-2 hover:bg-sunken'"
            type="button"
            @click="viewMode = 'card'"
          >
            <span
              aria-hidden="true"
              class="pi pi-th-large text-sm"
            />
          </button>
          <button
            :aria-label="uiLabels.viewTable"
            :aria-pressed="viewMode === 'table'"
            class="tap-target relative flex h-9 w-9 items-center justify-center rounded-r-control border-l border-border transition-colors"
            :class="viewMode === 'table' ? 'bg-accent text-white' : 'bg-paper text-text-2 hover:bg-sunken'"
            type="button"
            @click="viewMode = 'table'"
          >
            <span
              aria-hidden="true"
              class="pi pi-list text-sm"
            />
          </button>
        </div>

        <template v-if="canCreate">
          <slot
            v-if="hasCreateSlot"
            :close="closeCreate"
            name="create"
            :open="openCreate"
            :visible="isCreateOpen"
          />
          <Button
            v-else
            icon="pi pi-plus"
            :label="createLabel"
            @click="openCreate"
          />
        </template>
      </template>
    </ListToolbar>

    <!-- Every filter in force, primary and secondary, removable one by one,
         except a page's chips that the filter row already shows lit. -->
    <ActiveFilterChips
      :chips="rowChips"
      @remove="removeFilterChip"
      @reset="resetFilters"
    />

    <!-- Card skeleton: loading rows shaped like the cards (ListRowSkeleton),
         in the same list. `#card-skeleton` gives rows matching the page's own
         card (its lead, figures and status). -->
    <ul
      v-if="isLoading && !hasRows && (cardOnly || (isMobile && forceCardOnMobile) || (showCardView && viewMode === 'card'))"
      aria-busy="true"
      :aria-label="uiLabels.loading"
      class="grid grid-cols-[minmax(0,1fr)]"
      :class="cardGridClass"
      data-card-skeleton
    >
      <slot name="card-skeleton">
        <ListRowSkeleton :count="6" />
      </slot>
    </ul>
    <!-- Table skeleton -->
    <div
      v-else-if="isLoading && !hasRows"
      class="overflow-auto rounded-[var(--radius-card)] border border-border bg-paper shadow-[var(--shadow-card)]"
    >
      <table class="min-w-full text-sm">
        <thead>
          <tr>
            <th
              v-if="showStatusColumn"
              class="w-1 border-b border-border bg-paper py-3 pl-4 pr-0"
            />
            <th
              v-for="(col, ci) in columns"
              :key="colKey(col, ci)"
              class="border-b border-border bg-paper px-4 py-3"
            >
              <Skeleton
                height="0.75rem"
                width="5rem"
              />
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="n in 5"
            :key="n"
            class="bg-paper"
          >
            <td
              v-if="showStatusColumn"
              class="border-b border-border-2 py-3 pl-4 pr-0"
            >
              <Skeleton
                height="1.5rem"
                width="0.25rem"
              />
            </td>
            <td
              v-for="(col, ci) in columns"
              :key="colKey(col, ci)"
              class="border-b border-border-2 px-4 py-3"
            >
              <Skeleton height="1rem" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <EmptyState
      v-else-if="isError"
      :description="errorStateDescription"
      framed
      :title="errorStateMessage"
      tone="error"
    >
      <template
        v-if="hasRetryListener"
        #action
      >
        <Button
          class="tap-target"
          icon="pi pi-refresh"
          :label="retryLabel ?? uiLabels.retry"
          severity="secondary"
          type="button"
          variant="outlined"
          @click="onRetry"
        />
      </template>
    </EmptyState>
    <!-- Rows exist, or may: the search / filters just match none of them. -->
    <EmptyState
      v-else-if="showNoMatches"
      :action-label="noMatchesAction"
      :title="noMatchesMessage"
      variant="quiet"
      @action="onNoMatchesAction"
    />
    <!-- Nothing here: framed in the list's slot, with the one way forward. -->
    <EmptyState
      v-else-if="!hasRows"
      :description="emptyDescription"
      framed
      :icon="emptyIcon"
      :title="emptyStateMessage"
    >
      <template
        v-if="hasEmptyAction"
        #action
      >
        <slot name="empty-action">
          <slot
            v-if="hasCreateSlot"
            :close="closeCreate"
            name="create"
            :open="openCreate"
            :visible="isCreateOpen"
          />
          <Button
            v-else
            class="tap-target"
            icon="pi pi-plus"
            :label="createLabel"
            type="button"
            @click="openCreate"
          />
        </slot>
      </template>
    </EmptyState>
    <div v-else>
      <!-- Mobile (≤760px): forced card list when a #card slot exists. A list
           of like things, so a `ul`, one `li` per card. -->
      <ul
        v-if="isMobile && forceCardOnMobile"
        class="grid grid-cols-[minmax(0,1fr)]"
        :class="cardGridClass"
        data-card-list
      >
        <li
          v-for="(row, index) in filteredData"
          :key="getRowKey(row, index)"
          class="card-fade-up h-full min-w-0"
        >
          <slot
            :index="index"
            name="card"
            :query="searchValue"
            :row="row"
          />
        </li>
      </ul>
      <!-- Desktop (or mobile when tableOnMobile): card/table per viewMode/cardOnly -->
      <div v-else>
        <ul
          v-if="cardOnly || viewMode === 'card'"
          class="grid grid-cols-[minmax(0,1fr)]"
          :class="cardGridClass"
          data-card-list
        >
          <li
            v-for="(row, index) in filteredData"
            :key="getRowKey(row, index)"
            class="card-fade-up h-full min-w-0"
          >
            <slot
              :index="index"
              name="card"
              :query="searchValue"
              :row="row"
            />
          </li>
        </ul>
        <div v-else>
          <div class="dt-paper overflow-auto rounded-[var(--radius-card)] border border-border bg-paper shadow-[var(--shadow-card)]">
            <table class="min-w-full text-sm">
              <thead>
                <tr>
                  <th
                    v-if="showStatusColumn"
                    class="w-1 border-b border-border bg-paper py-3 pl-4 pr-0"
                  />
                  <th
                    v-for="header in table.getHeaderGroups()[0]?.headers ?? []"
                    :key="header.id"
                    class="border-b border-border bg-paper px-4 py-3 text-left whitespace-nowrap text-xs font-semibold uppercase tracking-[0.06em] text-text-2"
                  >
                    <FlexRender
                      :props="header.getContext()"
                      :render="header.column.columnDef.header"
                    />
                  </th>
                  <th
                    v-if="isClickable"
                    class="border-b border-border bg-paper px-4 py-3"
                  />
                </tr>
              </thead>
              <tbody>
                <template
                  v-for="(row, rowIndex) in table.getRowModel().rows"
                  :key="row.id"
                >
                  <tr v-if="groupLabelAt(table.getRowModel().rows, rowIndex) !== undefined">
                    <!-- A caption, not a band: no fill, a hairline rule above each
                         group but the first (settled in the dev tweaks panel,
                         2026-10-01, over the sunken band). -->
                    <td
                      class="border-b border-border-2 bg-paper px-4 pt-2.5 pb-1.5 text-micro font-semibold uppercase tracking-wide text-text-2"
                      :class="rowIndex === 0 ? undefined : 'border-t border-t-border'"
                      :colspan="desktopColumnCount"
                    >
                      {{ groupLabelAt(table.getRowModel().rows, rowIndex) }}
                    </td>
                  </tr>
                  <tr
                    :aria-current="isActiveRow(row.original, rowIndex) || undefined"
                    class="dt-row bg-paper"
                    :class="isClickable ? 'cursor-pointer' : undefined"
                    @auxclick="onRowEvent($event, row.original)"
                    @click="onRowEvent($event, row.original)"
                  >
                    <td
                      v-if="showStatusColumn"
                      class="border-b border-border-2 py-3 pl-4 pr-0 align-middle"
                    >
                      <slot
                        name="status-cell"
                        :row="row.original"
                      >
                        <span
                          aria-hidden="true"
                          class="block h-6 w-1 rounded-full"
                          :style="{ background: statusDotColor(row.original) }"
                          :title="rowStatus(row.original).label"
                        />
                        <span
                          v-if="rowStatus(row.original).label"
                          class="sr-only"
                        >{{ rowStatus(row.original).label }}</span>
                      </slot>
                    </td>
                    <!-- getAllCells, not getVisibleCells: the latter belongs to v9's
                       optional columnVisibilityFeature, which dataTableFeatures does
                       not register — calling it throws and blanks every populated
                       table. DataTable has no column-visibility UI, so all == visible. -->
                    <td
                      v-for="cell in row.getAllCells()"
                      :key="cell.id"
                      class="border-b border-border-2 px-4 py-3"
                    >
                      <FlexRender
                        v-if="cell.column.columnDef.cell"
                        :props="cell.getContext()"
                        :render="cell.column.columnDef.cell"
                      />
                      <span v-else>
                        {{ renderCellValue(cell.getValue()) }}
                      </span>
                    </td>
                    <td
                      v-if="isClickable"
                      class="border-b border-border-2 px-4 py-3 text-right text-text-3"
                    >
                      <RouterLink
                        v-if="rowTo"
                        :aria-label="uiLabels.openRow(rowName(row))"
                        class="tap-target relative inline-grid size-7 place-items-center rounded-control text-text-3 outline-none hover:text-text focus-visible:bg-accent-soft focus-visible:text-accent"
                        data-row-open
                        :to="rowTo(row.original)"
                        @click.stop
                      >
                        <span
                          aria-hidden="true"
                          class="pi pi-chevron-right text-xs!"
                        />
                      </RouterLink>
                      <button
                        v-else
                        :aria-label="uiLabels.openRow(rowName(row))"
                        class="tap-target relative inline-grid size-7 place-items-center rounded-control text-text-3 outline-none hover:text-text focus-visible:bg-accent-soft focus-visible:text-accent"
                        data-row-open
                        type="button"
                        @click.stop="handleRowClick(row.original)"
                      >
                        <span
                          aria-hidden="true"
                          class="pi pi-chevron-right text-xs!"
                        />
                      </button>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <ListPager
      v-if="isServerPaginated && (totalPages ?? 0) > 1"
      :label="pageLabel ?? defaultPageLabel"
      :page="page ?? 1"
      :total-pages="totalPages ?? 1"
      @update:page="goToPage"
    />

    <component
      :is="createModal"
      v-if="canCreate && createModal"
      v-model:visible="isCreateOpen"
      v-bind="createModalProps"
    />
    <slot
      v-else-if="canCreate && hasCreateModalSlot"
      :close="closeCreate"
      name="create-modal"
      :open="openCreate"
      :visible="isCreateOpen"
    />

    <!-- Mobile picker sheet — one per filter (every mobile filter is a pill). -->
    <template
      v-for="filter in filters"
      :key="`sheet-${filter.key}`"
    >
      <OptionPickerSheet
        v-if="isMobile"
        :apply-label="applyLabel"
        :clear-label="clearLabel"
        :model-value="openFilterSheet === filter.key"
        :multi="filter.multi"
        :options="optionsFor(filter)"
        :selected="filterValueFor(filter.key)"
        :title="filter.label"
        @update:model-value="openFilterSheet = $event ? filter.key : null"
        @update:selected="setFilter(filter.key, $event)"
      />
    </template>
  </div>
</template>
