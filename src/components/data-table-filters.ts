export type DataTableFilterOption = {
    label: string
    value: string
    /**
     * Rows this option would show. Rendered in the open list and the picker
     * sheet, where you are comparing options — never in the closed control or
     * the mobile pill, which have no width to spare. Only pass a number counted
     * over the WHOLE set: a count of the loaded page is a wrong answer, and a
     * wrong number next to a filter is worse than none.
     */
    count?: number
};

import { visibleChips } from "./filter-chips-visibility";

export type DataTableFilter = {
    key: string
    label: string
    options: DataTableFilterOption[]
    /** Multi-select → picker sheet (with Apply) instead of single chips. */
    multi?: boolean
    placeholder?: string
    /**
     * Drop options whose `count` is 0. On by default; pass `false` where the
     * counts follow the search box keystroke by keystroke, so the list does
     * not reflow under the user's hand. Options without a count are untouched.
     */
    hideEmpty?: boolean
};

/**
 * A filter the PAGE owns — one of its `#filters` / `#more-filters` controls,
 * which DataTable cannot read — described so DataTable can show it as a
 * removable chip. `key` comes back in `remove-filter` when the chip is removed.
 */
export type DataTableActiveFilter = {
    key: string
    /** The whole chip text, filter and value together: "Årsmodell: 2015–2020". */
    label: string
    /**
     * Set by a control in `#more-filters`. These are counted into the
     * "Flere filtre (n)" button unless the page passes `more-filters-count`.
     */
    secondary?: boolean
    /**
     * The page already draws this filter in the filter row: a chip it owns in
     * `#filters` ("Krever oppfølging 2"), lit while it is in force. It still
     * counts as a filter (a chip matching nothing gets the quiet "no matches"
     * line and "Nullstill filtre", which clears it), but it gets no second,
     * removable chip under the row: the lit chip says it already, and "Alle"
     * is the way out.
     */
    inFilterRow?: boolean
};

/** One removable chip, and where it came from. */
export type ActiveFilterChip = DataTableActiveFilter & {
    /** `declarative` chips are cleared by DataTable; `page` chips by the page. */
    source: "declarative" | "page"
};

/**
 * `null`/`undefined` can reach the record even though the type says string: a
 * cleared OpenVue Select emits `null`, and a page's computed setter passes on
 * whatever it was given.
 */
export type FilterValue = string | string[] | null | undefined;
export type FilterValues = Record<string, FilterValue>;

/** Single-select filters with a small option set render as inline chips. */
export const CHIP_OPTION_LIMIT = 4;

export function isChipFilter (filter: DataTableFilter): boolean {
    return !filter.multi && filter.options.length <= CHIP_OPTION_LIMIT;
}

/**
 * The one definition of "this filter is not set": `""`, `null` and `undefined`,
 * and an array holding nothing else. Every count, chip and empty-state decision
 * goes through it, so a Select cleared to `""` can never read as a filter.
 */
export function isUnsetValue (value: unknown): boolean {
    if (value === null || value === undefined || value === "") return true;
    if (Array.isArray(value)) return value.every(entry => isUnsetValue(entry));
    return false;
}

/**
 * The options a filter renders, with the empty ones hidden. Unlike a chip row
 * there is no "all" option to protect — clearing the control is the way back —
 * so only the selected value(s) and uncounted options are guaranteed to stay.
 */
export function visibleFilterOptions (filter: DataTableFilter, values: FilterValues | undefined): DataTableFilterOption[] {
    return visibleChips(filter.options, filterValue(values, filter.key), filter.hideEmpty ?? true, { keepFirst: false });
}

/** A value with every unset spelling folded away: `""` for a single, no blanks in a multi. */
export function normalizeFilterValue (value: FilterValue): string | string[] {
    if (Array.isArray(value)) {
        return value.filter((entry): entry is string => !isUnsetValue(entry));
    }
    return isUnsetValue(value) ? "" : (value as string);
}

/** A filter's stored value, normalised: unset is always `""` (or `[]`), never null. */
export function filterValue (values: FilterValues | undefined, key: string): string | string[] {
    return normalizeFilterValue(values?.[key]);
}

/** Normalize any stored value to a single string (first entry for arrays). */
export function singleValue (values: FilterValues | undefined, key: string): string {
    const value = filterValue(values, key);
    return Array.isArray(value) ? (value[0] ?? "") : value;
}

export function isFilterActive (values: FilterValues | undefined, filter: DataTableFilter): boolean {
    return !isUnsetValue(filterValue(values, filter.key));
}

function optionLabel (filter: DataTableFilter, value: string): string | undefined {
    return filter.options.find(option => option.value === value)?.label;
}

/**
 * What a filter says about itself — the mobile pill, the closed desktop Select
 * and the active-filter chip all use it: the filter's own label while it is not
 * set ("Status", never a bare "Alle"), "Status: Aktiv" once it is, and a count
 * for a multi-select holding several values ("Lokasjon (3)").
 */
export function filterSummary (values: FilterValues | undefined, filter: DataTableFilter): string {
    const value = filterValue(values, filter.key);
    const selected = Array.isArray(value) ? value : value ? [value] : [];
    if (selected.length === 0) return filter.label;
    if (selected.length > 1) return `${filter.label} (${selected.length})`;
    const [only] = selected;
    if (only === undefined) return filter.label;
    const label = optionLabel(filter, only);
    // Options can arrive after the value (loaded from the API): say which
    // filter is set rather than show an id.
    return label === undefined ? filter.label : `${filter.label}: ${label}`;
}

/** Immutably set one filter's value within the values record. */
export function withFilter (values: FilterValues | undefined, key: string, value: FilterValue): Record<string, string | string[]> {
    return { ...normalizedValues(values), [key]: normalizeFilterValue(value) };
}

/** The value that means "not filtered" for this filter: `[]` for multi, else `""`. */
export function clearedValue (filter: DataTableFilter): string | string[] {
    return filter.multi ? [] : "";
}

/** Every declarative filter cleared; keys the page stores alongside are kept. */
export function clearedFilterValues (filters: DataTableFilter[] | undefined, values: FilterValues | undefined): Record<string, string | string[]> {
    const next = normalizedValues(values);
    for (const filter of filters ?? []) {
        next[filter.key] = clearedValue(filter);
    }
    return next;
}

/** One chip per declarative filter that is set, in the order the filters are declared. */
export function declarativeFilterChips (filters: DataTableFilter[] | undefined, values: FilterValues | undefined): ActiveFilterChip[] {
    return (filters ?? [])
        .filter(filter => isFilterActive(values, filter))
        .map(filter => ({ key: filter.key, label: filterSummary(values, filter), source: "declarative" as const }));
}

/**
 * Every active filter as a chip: DataTable's own declarative filters first,
 * then the ones the page reported through `active-filters`.
 */
export function activeFilterChips (
    filters: DataTableFilter[] | undefined,
    values: FilterValues | undefined,
    pageFilters: DataTableActiveFilter[] | undefined
): ActiveFilterChip[] {
    return [
        ...declarativeFilterChips(filters, values),
        ...(pageFilters ?? []).map(filter => ({ ...filter, source: "page" as const }))
    ];
}

/**
 * The n in "Flere filtre (n)": what the page says when it says it, otherwise
 * the page's active filters that are flagged `secondary`.
 */
export function moreFiltersActiveCount (explicit: number | undefined, pageFilters: DataTableActiveFilter[] | undefined): number {
    if (explicit !== undefined) return Math.max(0, explicit);
    return (pageFilters ?? []).filter(filter => filter.secondary).length;
}

/**
 * A range filter's value, for its chip: "2015–2020", "≥ 2015", "≤ 2020", or
 * `""` when neither end is set. Symbols rather than words, so it reads the
 * same in every locale; pass numbers pre-formatted if they need grouping.
 */
export function formatRangeFilter (min: string | number | null | undefined, max: string | number | null | undefined): string {
    const from = isUnsetValue(min) ? "" : String(min).trim();
    const to = isUnsetValue(max) ? "" : String(max).trim();
    if (from && to) return `${from}–${to}`;
    if (from) return `≥ ${from}`;
    if (to) return `≤ ${to}`;
    return "";
}

function normalizedValues (values: FilterValues | undefined): Record<string, string | string[]> {
    const next: Record<string, string | string[]> = {};
    for (const [key, value] of Object.entries(values ?? {})) {
        next[key] = normalizeFilterValue(value);
    }
    return next;
}
