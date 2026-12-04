import { computed, inject, onBeforeUnmount, provide, shallowReactive, type ComputedRef, type InjectionKey } from "vue";

import type { DetailStatusTone } from "../../types/detail";

/**
 * The list-row card's pure parts: the tone rail, the figure-column widths and
 * the fold rule (ListRowCard, ListRowFigure, ListRowSkeleton). Kept out of the
 * .vue files so the node suite can cover them.
 *
 * ── The fold rule ────────────────────────────────────────────────────────
 * A card's figures and status sit in fixed-width columns beside the text when
 * the card is wide, and fold under the text when it is narrow. "Wide" is one
 * rule, the same for every card: once the columns are out, at least
 * LIST_ROW_TEXT_ROOM_REM is left for the lead, the text and the chevron. The
 * card measures nothing. It knows its columns — each ListRowFigure registers
 * its width, and the status column is 9rem — so it knows the width it needs,
 * rounds it up to a step of LIST_ROW_FOLD_STEPS and writes the step on its
 * root; theme.css's variants put that step's container query to the card.
 *
 * So a card with one figure and a status folds below 40rem, one with two
 * figures and a status below 48rem, and a card with no columns has nothing
 * to fold — on a phone, in a narrow desktop column and at 1280px alike, with
 * no media breakpoint anywhere.
 *
 * The variants (theme.css):
 *   list-row-wide:    the columns fit beside the text
 *   list-row-folded:  they do not; they sit under the text
 *   list-row-full:    even the `repeats-meta` figures fit (the second tier)
 */

/** The room the lead, the text and the chevron keep beside the columns. */
export const LIST_ROW_TEXT_ROOM_REM = 21;

/** The container widths (rem) theme.css's fold variants can ask about. Keep in step with it. */
export const LIST_ROW_FOLD_STEPS = [24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68] as const;

/** Rail tones: DetailStatusBadge's, plus `none` for a list with no status at all. */
export type ListRowTone = DetailStatusTone | "none";

/**
 * The 4px status rail on the card's left edge, in the status mark tones.
 * `neutral` keeps the rail's space but paints nothing (a settled state beside
 * siblings that have one); `none` drops the rail, for lists with no status.
 */
export const LIST_ROW_RAILS: Record<Exclude<ListRowTone, "none">, string> = {
    ok: "bg-status-ok-mark",
    warn: "bg-status-warn-mark",
    info: "bg-status-info-mark",
    danger: "bg-status-danger-mark",
    neutral: "bg-transparent"
};

export function listRowRail (tone: ListRowTone): string | null {
    return tone === "none" ? null : LIST_ROW_RAILS[tone];
}

/** A figure column's fixed width, from a small set so columns line up down a list. */
export type ListRowFigureWidth = "xs" | "sm" | "md" | "lg" | "xl";

/**
 *  xs 4.5rem — a year, a short count
 *  sm 6rem   — a short price
 *  md 7.5rem — a price up to seven figures (the default): "1 234 567,00 kr"
 *              in Montserrat's tabular figures
 *  lg 9rem   — the list's headline price, set large
 *  xl 10rem  — a short text value (a place)
 */
export const LIST_ROW_FIGURE_REM: Record<ListRowFigureWidth, number> = {
    xs: 4.5,
    sm: 6,
    md: 7.5,
    lg: 9,
    xl: 10
};

/** Literal classes, so Tailwind sees them. Applied only while the card is wide. */
export const LIST_ROW_FIGURE_WIDTH_CLASS: Record<ListRowFigureWidth, string> = {
    xs: "list-row-wide:w-18",
    sm: "list-row-wide:w-24",
    md: "list-row-wide:w-30",
    lg: "list-row-wide:w-36",
    xl: "list-row-wide:w-40"
};

/** The status column (a DetailStatusBadge), 9rem like `lg`. */
export const LIST_ROW_STATUS_REM = 9;

/** The gap before each column (the grid's and the column row's `gap-x-4`). */
export const LIST_ROW_COLUMN_GAP_REM = 1;

export type ListRowColumn = {
    width: ListRowFigureWidth
    /** Shown only when every column fits; the meta line says it otherwise. */
    repeatsMeta: boolean
};

export type ListRowBudget = {
    /** The columns that fold: the primary figures and the status. */
    primary: number
    /** The `repeats-meta` columns, shown only when everything fits. */
    secondary: number
};

/** Total width (rem) of a card's columns, each with the gap before it. */
export function listRowBudget (columns: readonly ListRowColumn[], hasStatus: boolean): ListRowBudget {
    const cost = (column: ListRowColumn) => LIST_ROW_FIGURE_REM[column.width] + LIST_ROW_COLUMN_GAP_REM;
    const primary = columns.filter(column => !column.repeatsMeta).reduce((sum, column) => sum + cost(column), 0)
        + (hasStatus ? LIST_ROW_STATUS_REM + LIST_ROW_COLUMN_GAP_REM : 0);
    const secondary = columns.filter(column => column.repeatsMeta).reduce((sum, column) => sum + cost(column), 0);
    return { primary, secondary };
}

/**
 * The smallest fold step at least `rem` wide; undefined past the last step
 * (columns that wide never fit beside the text, so the card stays folded).
 */
export function listRowFoldStep (rem: number): number | undefined {
    return LIST_ROW_FOLD_STEPS.find(step => step >= rem);
}

/**
 * The attributes a card writes on its root for theme.css's fold variants:
 * the step at which its primary columns fit (`data-list-row-fold`), and the
 * step at which its `repeats-meta` columns fit as well (`data-list-row-full`,
 * only when it has any). An attribute left off means "never".
 */
export function listRowFoldAttrs (budget: ListRowBudget): Record<string, string | undefined> {
    const fold = listRowFoldStep(LIST_ROW_TEXT_ROOM_REM + budget.primary);
    const full = budget.secondary > 0
        ? listRowFoldStep(LIST_ROW_TEXT_ROOM_REM + budget.primary + budget.secondary)
        : undefined;
    return {
        "data-list-row-fold": fold === undefined ? undefined : String(fold),
        "data-list-row-full": full === undefined ? undefined : String(full)
    };
}

/**
 * The body grid, by what the card has. Folded, the columns sit in a second
 * row under the text (the lead and the trailing span both rows); wide, they
 * take a column of their own between the text and the trailing. Literal
 * strings, so Tailwind generates every one.
 */
export function listRowGridClass (hasLead: boolean, hasColumns: boolean): string {
    if (hasLead && hasColumns) {
        return "grid-cols-[auto_minmax(0,1fr)_auto] [grid-template-areas:'lead_text_trail'_'lead_cols_trail'] "
            + "list-row-wide:grid-cols-[auto_minmax(0,1fr)_auto_auto] list-row-wide:[grid-template-areas:'lead_text_cols_trail']";
    }
    if (hasLead) {
        return "grid-cols-[auto_minmax(0,1fr)_auto] [grid-template-areas:'lead_text_trail']";
    }
    if (hasColumns) {
        return "grid-cols-[minmax(0,1fr)_auto] [grid-template-areas:'text_trail'_'cols_trail'] "
            + "list-row-wide:grid-cols-[minmax(0,1fr)_auto_auto] list-row-wide:[grid-template-areas:'text_cols_trail']";
    }
    return "grid-cols-[minmax(0,1fr)_auto] [grid-template-areas:'text_trail']";
}

// ── Registration ─────────────────────────────────────────────────────────────
// A card learns its columns from the ListRowFigures rendered in its #figures
// slot, which register on setup and leave on unmount. A figure outside a card
// registers nowhere.

export type ListRowRegistry = {
    /** Takes a getter, so a figure whose props change is re-measured. Returns the way out. */
    register: (column: () => ListRowColumn) => () => void
};

export const LIST_ROW_REGISTRY: InjectionKey<ListRowRegistry> = Symbol("aadalen-list-row");

/** The registry itself, apart from provide(), so the node suite can drive it. */
export function createListRowRegistry (): ListRowRegistry & { columns: ComputedRef<ListRowColumn[]> } {
    const registered = shallowReactive(new Map<symbol, () => ListRowColumn>());
    return {
        register: column => {
            const key = Symbol("column");
            registered.set(key, column);
            return () => {
                registered.delete(key);
            };
        },
        columns: computed(() => [...registered.values()].map(column => column()))
    };
}

/** Card side: provide a registry, and read the columns registered in it. */
export function provideListRowRegistry (): { columns: ComputedRef<ListRowColumn[]> } {
    const registry = createListRowRegistry();
    provide(LIST_ROW_REGISTRY, { register: registry.register });
    return { columns: registry.columns };
}

/** Figure side: register for as long as the figure is mounted. */
export function useListRowColumn (column: () => ListRowColumn): void {
    const registry = inject(LIST_ROW_REGISTRY, null);
    if (!registry) return;
    onBeforeUnmount(registry.register(column));
}

// ── A control beside the card (ListRowItem #control) ─────────────────────────

/** Read at render time (slots are not reactive). */
export const LIST_ROW_ITEM: InjectionKey<{ hasControl: () => boolean }> = Symbol("aadalen-list-row-item");

/**
 * A ListRowGroup's `uniform`: its rows reserve the reference line and the meta
 * line even when a row has neither, so every row in the list is the same
 * height. For registers where most rows have both and a few do not (a
 * customer without an org number), which otherwise read as a ragged list.
 */
export const LIST_ROW_UNIFORM: InjectionKey<boolean> = Symbol("aadalen-list-row-uniform");
