// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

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

    it("a click on a row's own button or link is that control's, not the row's", async () => {
        const onRowClick = vi.fn();
        const withButton = [
            helper.accessor("name", { header: "Navn" }),
            helper.display({ id: "act", header: "Handling", cell: () => h("button", { type: "button", class: "egen" }, "Rediger") })
        ] as unknown as DataTableColumnDef<Row>[];
        const table = mountKit(DataTable<Row>, { props: { rows, columns: withButton, onRowClick, rowKey: (row: Row) => row.id, hideSearch: true } });
        await table.find("tbody tr.dt-row button.egen").trigger("click");
        expect(onRowClick).not.toHaveBeenCalled();
        await table.find("tbody tr.dt-row td").trigger("click");
        expect(onRowClick).toHaveBeenCalledTimes(1);
    });

    it("with rowTo the open control is a real link, a row click navigates, and ctrl-click opens a new tab", async () => {
        const router = createRouter({ history: createMemoryHistory(), routes: [{ path: "/", component: { render: () => null } }, { path: "/p/:id", component: { render: () => null } }] });
        await router.push("/");
        const open = vi.spyOn(window, "open").mockImplementation(() => null);
        const table = mountKit(DataTable<Row>, {
            props: { rows, columns, rowTo: (row: Row) => `/p/${row.id}`, rowKey: (row: Row) => row.id, hideSearch: true },
            global: { plugins: [router] }
        });
        const link = table.find("tbody tr.dt-row a[data-row-open]");
        expect(link.attributes("href")).toBe("/p/1");
        expect(link.attributes("aria-label")).toBe("Open Ola Nordmann");

        await table.find("tbody tr.dt-row td").trigger("click", { ctrlKey: true });
        expect(open).toHaveBeenCalledWith("/p/1", "_blank", "noopener");
        expect(router.currentRoute.value.path).toBe("/");

        await table.find("tbody tr.dt-row td").trigger("click");
        await new Promise(resolve => setTimeout(resolve));
        expect(router.currentRoute.value.path).toBe("/p/1");
        open.mockRestore();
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
