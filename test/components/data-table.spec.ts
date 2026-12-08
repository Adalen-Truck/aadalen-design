// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import DataTable from "../../src/components/DataTable.vue";
import { createDataTableColumnHelper, type DataTableColumnDef } from "../../src/components/data-table-columns";
import { mountKit, stubMatchMedia } from "./mount";

type Row = { id: string; name: string; email: string };
const helper = createDataTableColumnHelper<Row>();
const columns = [
    helper.accessor("name", { header: "Navn" }),
    helper.accessor("email", { header: "E-post" })
    // The helper's defs as DataTable takes them, as a page's template does.
] as unknown as DataTableColumnDef<Row>[];
const rows: Row[] = [
    { id: "1", name: "Ola Nordmann", email: "ola@sandkasse.example" },
    { id: "2", name: "Kari Nordmann", email: "kari@sandkasse.example" }
];

describe("DataTable rows", () => {
    beforeEach(() => stubMatchMedia());
    afterEach(() => { document.body.innerHTML = ""; });

    it("a clickable row stays a table row, with a named open button for the keyboard", async () => {
        const onRowClick = vi.fn();
        const table = mountKit(DataTable<Row>, { props: { rows, columns, onRowClick, rowKey: (row: Row) => row.id, hideSearch: true } });
        const row = table.find("tbody tr.dt-row");
        expect(row.attributes("role")).toBeUndefined();
        expect(row.attributes("tabindex")).toBeUndefined();
        const open = row.find("button[data-row-open]");
        expect(open.attributes("aria-label")).toBe("Open Ola Nordmann");
        await open.trigger("click");
        expect(onRowClick).toHaveBeenCalledTimes(1);
        expect(onRowClick).toHaveBeenCalledWith(rows[0]);
        await row.find("td").trigger("click");
        expect(onRowClick).toHaveBeenCalledTimes(2);
    });

    it("a row that opens nothing has no open button", () => {
        const table = mountKit(DataTable<Row>, { props: { rows, columns, hideSearch: true } });
        expect(table.find("button[data-row-open]").exists()).toBe(false);
    });

    it("a status mark with a label says it in words; the coloured bar itself is hidden", () => {
        const table = mountKit(DataTable<Row>, {
            props: { rows, columns, hideSearch: true, statusAccessor: () => ({ tone: "danger" as const, label: "Forfalt" }) }
        });
        const cell = table.find("tbody tr.dt-row td");
        expect(cell.find(".sr-only").text()).toBe("Forfalt");
        expect(cell.find("[aria-hidden=true]").attributes("title")).toBe("Forfalt");
    });
});
