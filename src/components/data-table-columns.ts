import { createColumnHelper, tableFeatures, type ColumnDef, type RowData } from "@tanstack/vue-table";

/**
 * TanStack Table v9 threads a `TFeatures` generic through every table type so
 * column defs are checked against the features the table actually registers.
 * DataTable registers no optional features (search/filter/pagination are
 * implemented outside the table), so this is the single feature set every
 * consumer shares — pages use these pre-bound aliases instead of passing the
 * generic themselves.
 */
export const dataTableFeatures = tableFeatures({});

export type DataTableFeatures = typeof dataTableFeatures;

/** v8's `ColumnDef<TData, TValue>`, bound to DataTable's feature set. */
export type DataTableColumnDef<TData extends RowData, TValue = unknown> = ColumnDef<DataTableFeatures, TData, TValue>;

/** v8's `createColumnHelper<TData>()`, bound to DataTable's feature set. */
export function createDataTableColumnHelper<TData extends RowData> () {
    return createColumnHelper<DataTableFeatures, TData>();
}
