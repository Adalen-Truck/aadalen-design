/**
 * Which options a filter control actually renders.
 *
 * Extracted from the components because the interesting cases are the ones
 * that are awkward to check by hand — the active option going empty, the reset
 * option going empty, counts arriving late — and each of them strands the user
 * somewhere different. `FilterChips`, an app's filter select and the
 * DataTable's declarative filters all decide through this one function, so a filter hides
 * the same options wherever it is drawn.
 */

export type ChipVisibilityOption<T extends string> = {
    value: T
    count?: number
};

export type VisibilityOptions = {
    /**
     * Whether the first option is the reset ("Alle") and must always survive.
     * True for chip rows and a filter select, whose first entry is the way
     * back; false for DataTable filters, which have no "all" option — clearing
     * the control is their way back.
     */
    keepFirst?: boolean
};

/**
 * Hides options that match nothing, with exceptions that exist to keep the
 * user oriented rather than to look tidy.
 *
 * **The active option is never hidden.** Counts cover the whole set, so they
 * do not move while someone types — but they do move when the data refetches.
 * Hiding the option that is currently selected would leave an empty list with
 * no visible reason for it and nothing to click to undo it. A multi-select
 * keeps every selected value for the same reason.
 *
 * **The first option is never hidden** when `keepFirst` is on. By convention
 * it is the reset ("Alle"), and it is the way back. It reads zero only when the
 * whole collection is empty, and at that point the page's empty state is the
 * thing that should be doing the talking, not a vanished filter row.
 *
 * An option with no `count` is always shown: a count is an optional promise
 * about the whole set, and controls that cannot make that promise honestly
 * omit it (the portal's marketplace does). Absence of a number is not evidence of
 * absence of matches.
 */
export function visibleChips<T extends string, O extends ChipVisibilityOption<T>> (
    options: readonly O[],
    active: T | readonly T[],
    hideEmpty: boolean,
    { keepFirst = true }: VisibilityOptions = {}
): O[] {
    if (!hideEmpty) {
        return [...options];
    }

    const selected = new Set<string>(Array.isArray(active) ? active : [active as T]);

    return options.filter((option, index) =>
        (keepFirst && index === 0)
        || selected.has(option.value)
        || option.count === undefined
        || option.count > 0);
}
