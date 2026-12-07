import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { useTable } from "@tanstack/vue-table";
import {
    createDataTableColumnHelper,
    dataTableFeatures,
    type DataTableColumnDef
} from "../src/components/data-table-columns";

// Contract gate between DataTable.vue's template and TanStack Table v9's
// feature-gated instance API.
//
// v9 only attaches an API (getVisibleCells, getIsSelected, toggleSorting, …)
// when the corresponding optional feature is registered, and DataTable
// registers none (`tableFeatures({})`): search/filter/pagination live outside
// the table. A template call into an unregistered feature is invisible to
// typecheck, build and the composable specs — it throws on the first rendered
// row and blanks every populated list page (the empty User Links page,
// 2026-08). This spec constructs a table exactly as DataTable.vue does,
// scrapes the SFC for every method called on a table/row/cell/header, and
// fails if any of them does not exist on the real instance.

const repoRoot = join(__dirname, "..");
const dataTableSfc = readFileSync(
    join(repoRoot, "src", "components", "DataTable.vue"),
    "utf8"
);

type Person = { id: string; name: string; age: number };

const columnHelper = createDataTableColumnHelper<Person>();

// Mirror real pages: accessor columns plus a display column (UserLinksPage's
// "select"/"actions" columns are display columns).
const columns: DataTableColumnDef<Person, unknown>[] = [
    columnHelper.display({ id: "select", header: "Select" }),
    columnHelper.accessor("name", { header: "Name" }) as DataTableColumnDef<Person, unknown>,
    columnHelper.accessor("age", { header: "Age" }) as DataTableColumnDef<Person, unknown>
];

const data: Person[] = [
    { id: "1", name: "Alice", age: 34 },
    { id: "2", name: "Bob", age: 41 }
];

function buildTable () {
    return useTable<typeof dataTableFeatures, Person>({
        features: dataTableFeatures,
        get data () {
            return data;
        },
        columns
    });
}

/** The value at an index the test has just built, or a failure that says which one is missing. */
function at<T> (items: readonly T[], index: number, what: string): T {
    const item = items[index];
    if (item === undefined) throw new Error(`${what}[${index}] is missing`);
    return item;
}

/** Every `<root>.a.b.method(` chain in the SFC, for the given root. */
function scrapeCalls (root: string): string[] {
    const calls = new Set<string>();
    const pattern = new RegExp(`\\b${root}((?:\\.\\w+)+)\\(`, "g");
    for (const match of dataTableSfc.matchAll(pattern)) {
        const chain = match[1];
        if (chain) calls.add(chain.slice(1));
    }
    return [...calls];
}

function resolvePath (target: unknown, path: string): unknown {
    let current = target;
    for (const segment of path.split(".")) {
        if (current === null || current === undefined) return current;
        current = (current as Record<string, unknown>)[segment];
    }
    return current;
}

describe("DataTable template ↔ TanStack v9 instance contract", () => {
    const table = buildTable();
    const row = at(table.getRowModel().rows, 0, "rows");
    const cell = at(row.getAllCells(), 1, "cells");
    const header = at(at(table.getHeaderGroups(), 0, "header groups").headers, 1, "headers");
    const roots = { table, row, cell, header };

    for (const [root, instance] of Object.entries(roots)) {
        it(`every \`${root}.*()\` call in the template exists on the instance`, () => {
            const calls = scrapeCalls(root);
            expect(calls.length).toBeGreaterThan(0);
            for (const call of calls) {
                const resolved = resolvePath(instance, call);
                expect(typeof resolved, `\`${root}.${call}()\` is not a function on the v9 instance — `
                    + "it belongs to a feature dataTableFeatures does not register, and will "
                    + "throw at render time on every populated table").toBe("function");
            }
        });
    }

    it("renders the exact path the template walks: header groups → rows → cells → values", () => {
        expect(table.getHeaderGroups()).toHaveLength(1);
        expect(at(table.getHeaderGroups(), 0, "header groups").headers).toHaveLength(3);

        const rows = table.getRowModel().rows;
        expect(rows).toHaveLength(2);

        const cells = at(rows, 0, "rows").getAllCells();
        expect(cells).toHaveLength(3);
        const name = at(cells, 1, "cells");
        expect(name.getValue()).toBe("Alice");
        expect(at(cells, 2, "cells").getValue()).toBe(34);

        // FlexRender's inputs: a context for every cell/header, and a default
        // `cell` renderer resolved on accessor columns.
        expect(name.getContext().row.original).toEqual(data[0]);
        expect(typeof name.column.columnDef.cell).toBe("function");
        expect(header.getContext().header.id).toBe(header.id);
    });
});
