import { computed, inject, provide, type ComputedRef, type InjectionKey } from "vue";

import { useUiLabels } from "../../labels";

/**
 * A skeleton region is announced once: `aria-busy` on the region and one
 * visually hidden «Laster», never one per grey bar. Every block skeleton
 * (TableSkeleton, FieldGridSkeleton, ChartSkeleton, TextSkeleton, a loading
 * DetailGlance) is its own region, unless it sits inside a busy one
 * (SkeletonRegion, or another skeleton): then it stays quiet and the outer
 * region speaks for it.
 */
export const SKELETON_REGION: InjectionKey<ComputedRef<boolean>> = Symbol("aadalen-skeleton-region");

/**
 * For a block skeleton: whether it announces itself (`announce`, false
 * inside a busy region) and the words it says. It marks everything inside it
 * as already announced.
 */
export function useSkeletonRegion (label: () => string | undefined): {
    announce: ComputedRef<boolean>
    statusLabel: ComputedRef<string>
} {
    const outer = inject(SKELETON_REGION, undefined);
    const uiLabels = useUiLabels();
    provide(SKELETON_REGION, computed(() => true));
    return {
        announce: computed(() => !outer?.value),
        statusLabel: computed(() => label() ?? uiLabels.value.loading)
    };
}

/**
 * Bar widths that read as text: varied, never two alike side by side, and
 * the same on every render (no random), so a test and a screenshot hold.
 */
export const SKELETON_WIDTHS = ["72%", "54%", "86%", "63%", "78%", "47%", "68%"] as const;

/** The n-th of SKELETON_WIDTHS, wrapping. */
export function skeletonWidth (n: number): string {
    const widths = SKELETON_WIDTHS;
    return widths[((n % widths.length) + widths.length) % widths.length] ?? "70%";
}

/** TableSkeleton's cells: DataTable's (`comfortable`) or OpenVue's `size="small"` (`compact`). */
export type TableSkeletonDensity = "comfortable" | "compact";
/** FieldGridSkeleton's pairs: read-only values or form fields. */
export type FieldGridSkeletonVariant = "facts" | "inputs";
/** What leads each TextSkeleton item. */
export type TextSkeletonLead = "none" | "avatar" | "icon";
/** SkeletonLine's side of the line. */
export type SkeletonLineAlign = "start" | "end";

const SKELETON_ROW = Symbol("aadalen-skeleton-row");

/** A placeholder row for a table that draws its own rows (OpenVue's DataTable). */
export type SkeletonRow = { readonly [key: string]: string } & { readonly [SKELETON_ROW]: true };

/**
 * `count` placeholder rows for an OpenVue DataTable's `:value` during its
 * first load, so the table keeps its own header, filter row, column widths
 * and row height while each body cell shows a SkeletonLine. Each row has a
 * unique string under `key` (the table's `data-key`, "id" by default).
 *
 *   <DataTable :value="isLoading ? skeletonRows(12) : rows" data-key="id" …>
 */
export function skeletonRows (count: number, key = "id"): SkeletonRow[] {
    return Array.from({ length: Math.max(0, count) }, (_, i) =>
        ({ [key]: `skeleton-${i}`, [SKELETON_ROW]: true }) as SkeletonRow);
}

/** Whether a row came from skeletonRows: guard a row click or a row class with it. */
export function isSkeletonRow (row: unknown): row is SkeletonRow {
    return typeof row === "object" && row !== null && SKELETON_ROW in row;
}
