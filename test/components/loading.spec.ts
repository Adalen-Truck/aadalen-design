// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { h } from "vue";

import DataTable from "../../src/components/DataTable.vue";
import { createDataTableColumnHelper, type DataTableColumnDef } from "../../src/components/data-table-columns";
import DetailGlance from "../../src/components/detail/DetailGlance.vue";
import DetailGlanceItem from "../../src/components/detail/DetailGlanceItem.vue";
import BusyNote from "../../src/components/loading/BusyNote.vue";
import ChartSkeleton from "../../src/components/loading/ChartSkeleton.vue";
import FieldGridSkeleton from "../../src/components/loading/FieldGridSkeleton.vue";
import SkeletonLine from "../../src/components/loading/SkeletonLine.vue";
import SkeletonRegion from "../../src/components/loading/SkeletonRegion.vue";
import TableSkeleton from "../../src/components/loading/TableSkeleton.vue";
import TextSkeleton from "../../src/components/loading/TextSkeleton.vue";
import { isSkeletonRow, skeletonRows, skeletonWidth, SKELETON_WIDTHS } from "../../src/components/loading/skeleton";
import { UI_LABELS } from "../../src/labels";
import { mountKit, stubMatchMedia } from "./mount";

afterEach(() => { document.body.innerHTML = ""; });

/** The visually hidden status labels in a mounted tree. */
const statusLabels = (root: Element): string[] =>
    [...root.querySelectorAll(".sr-only")].map(el => el.textContent?.trim() ?? "");

describe("TableSkeleton", () => {
    it("is one busy region with one status label, and hides its bars", () => {
        const skeleton = mountKit(TableSkeleton);
        const root = skeleton.find("[data-table-skeleton]");
        expect(root.attributes("aria-busy")).toBe("true");
        expect(statusLabels(skeleton.element)).toEqual(["Loading"]);
        expect(skeleton.find("table").attributes("aria-hidden")).toBe("true");
    });

    it("draws the columns and rows it is given, with a header", () => {
        const skeleton = mountKit(TableSkeleton, { props: { columns: 6, rows: 9 } });
        expect(skeleton.findAll("thead th")).toHaveLength(6);
        expect(skeleton.findAll("tbody tr")).toHaveLength(9);
        expect(skeleton.findAll("tbody tr:first-child td")).toHaveLength(6);
    });

    it("takes each column's width, and can leave out the header", () => {
        const skeleton = mountKit(TableSkeleton, { props: { columns: ["8rem", "40%", "6rem"], header: false } });
        expect(skeleton.find("thead").exists()).toBe(false);
        expect(skeleton.findAll("col").map(col => col.attributes("style"))).toEqual(["width: 8rem;", "width: 40%;", "width: 6rem;"]);
        expect(skeleton.findAll("tbody tr:first-child td")).toHaveLength(3);
    });

    it("compact cells read OpenVue's small padding tokens, with Aura's as the fallback", () => {
        const skeleton = mountKit(TableSkeleton, { props: { density: "compact" } });
        expect(skeleton.find("tbody td").classes()).toContain("p-[var(--p-datatable-body-cell-sm-padding,0.375rem_0.5rem)]");
    });

    it("adds DataTable's status column", () => {
        const skeleton = mountKit(TableSkeleton, { props: { columns: 3, status: true } });
        expect(skeleton.findAll("thead th")).toHaveLength(4);
        expect(skeleton.findAll("tbody tr:first-child td")).toHaveLength(4);
    });

    it("says the app's word for loading, or its own label", () => {
        const provided = mountKit(TableSkeleton, { global: { provide: { [UI_LABELS as symbol]: { loading: "Laster" } } } });
        expect(statusLabels(provided.element)).toEqual(["Laster"]);
        const own = mountKit(TableSkeleton, { props: { label: "Laster maskinparken" } });
        expect(statusLabels(own.element)).toEqual(["Laster maskinparken"]);
    });
});

describe("SkeletonRegion", () => {
    it("announces once for every skeleton inside it", () => {
        const region = mountKit(SkeletonRegion, {
            slots: { default: () => [h(TableSkeleton), h(ChartSkeleton), h(TextSkeleton, { items: 3 })] }
        });
        expect(region.attributes("aria-busy")).toBe("true");
        expect(statusLabels(region.element)).toEqual(["Loading"]);
        expect(region.element.querySelectorAll("[aria-busy]")).toHaveLength(0);
    });

    it("lets go when no longer busy, and keeps its content", async () => {
        const region = mountKit(SkeletonRegion, { props: { busy: true }, slots: { default: () => h("p", "Linde H25") } });
        await region.setProps({ busy: false });
        expect(region.attributes("aria-busy")).toBeUndefined();
        expect(statusLabels(region.element)).toEqual([]);
        expect(region.text()).toBe("Linde H25");
    });
});

describe("SkeletonLine", () => {
    it("is hidden from a screen reader and one line of text tall", () => {
        const line = mountKit(SkeletonLine);
        expect(line.attributes("aria-hidden")).toBe("true");
        expect(line.classes()).toContain("h-lh");
        expect(line.find(".p-skeleton").attributes("style")).toContain("width: 70%");
    });

    it("sits at the end of a right-aligned column", () => {
        const line = mountKit(SkeletonLine, { props: { align: "end", width: "4rem" } });
        expect(line.classes()).toContain("justify-end");
        expect(line.find(".p-skeleton").attributes("style")).toContain("width: 4rem");
    });
});

describe("skeletonRows", () => {
    it("gives count rows with unique keys under the table's data key", () => {
        const rows = skeletonRows(3, "maskinId");
        expect(rows).toHaveLength(3);
        expect(new Set(rows.map(row => row.maskinId)).size).toBe(3);
        expect(rows.every(row => isSkeletonRow(row))).toBe(true);
        expect(skeletonRows(-2)).toEqual([]);
    });

    it("tells a placeholder from a real row", () => {
        expect(isSkeletonRow({ id: "skeleton-0" })).toBe(false);
        expect(isSkeletonRow(null)).toBe(false);
        expect(isSkeletonRow(skeletonRows(1)[0])).toBe(true);
    });

    it("widths vary and wrap", () => {
        expect(skeletonWidth(0)).not.toBe(skeletonWidth(1));
        expect(skeletonWidth(SKELETON_WIDTHS.length)).toBe(skeletonWidth(0));
        expect(skeletonWidth(-1)).toBe(SKELETON_WIDTHS[SKELETON_WIDTHS.length - 1]);
    });
});

describe("FieldGridSkeleton", () => {
    it("draws the pairs in the columns it is given, announced once", () => {
        const grid = mountKit(FieldGridSkeleton, { props: { fields: 8, columns: 4 } });
        const root = grid.find("[data-field-grid-skeleton]");
        expect(root.attributes("aria-busy")).toBe("true");
        expect(root.classes()).toContain("grid-cols-4");
        expect(root.classes()).toContain("mobile:grid-cols-1");
        expect(grid.findAll("[data-field-skeleton]")).toHaveLength(8);
        expect(grid.findAll("[data-field-skeleton]").every(field => field.attributes("aria-hidden") === "true")).toBe(true);
        expect(statusLabels(grid.element)).toEqual(["Loading"]);
    });

    it("draws a field of the form's height for inputs", () => {
        const grid = mountKit(FieldGridSkeleton, { props: { fields: 2, variant: "inputs" } });
        const blocks = grid.findAll("[data-field-skeleton] > .p-skeleton");
        expect(blocks).toHaveLength(2);
        expect(blocks[0]?.attributes("style")).toContain("height: var(--control-height)");
    });
});

describe("ChartSkeleton", () => {
    it("holds the chart's height, announced once", () => {
        const chart = mountKit(ChartSkeleton, { props: { height: "18rem" } });
        expect(chart.attributes("aria-busy")).toBe("true");
        expect(chart.find("[data-chart-skeleton-plot]").attributes("style")).toContain("height: 18rem");
        expect(chart.find("[data-chart-skeleton-legend]").exists()).toBe(false);
        expect(statusLabels(chart.element)).toEqual(["Loading"]);
    });

    it("adds a title line and the legend's keys", () => {
        const chart = mountKit(ChartSkeleton, { props: { title: true, legend: true, legendItems: 4 } });
        expect(chart.find("[data-chart-skeleton-legend]").findAll(":scope > span")).toHaveLength(4);
        expect(chart.findAll("[data-skeleton-line]")).toHaveLength(5);
    });
});

describe("TextSkeleton", () => {
    it("draws items × lines, the last line of each short", () => {
        const text = mountKit(TextSkeleton, { props: { items: 4, lines: 2, lead: "avatar" } });
        const items = text.findAll("[data-text-skeleton-item]");
        expect(items).toHaveLength(4);
        expect(items[0]?.findAll("[data-skeleton-line]")).toHaveLength(2);
        expect(items[0]?.find("[data-skeleton-line]:last-child .p-skeleton").attributes("style")).toContain("width: 40%");
        expect(items[0]?.find(".p-skeleton-circle").exists()).toBe(true);
        expect(text.attributes("aria-busy")).toBe("true");
        expect(statusLabels(text.element)).toEqual(["Loading"]);
    });

    it("a paragraph has no lead", () => {
        const text = mountKit(TextSkeleton, { props: { lines: 3 } });
        expect(text.findAll("[data-text-skeleton-item]")).toHaveLength(1);
        expect(text.findAll("[data-text-skeleton-item] > .p-skeleton")).toHaveLength(0);
    });
});

describe("BusyNote", () => {
    it("is a polite live region with a spinner and its text", () => {
        const note = mountKit(BusyNote, { props: { label: "Sjekker registreringsnummeret …" } });
        expect(note.attributes("role")).toBe("status");
        expect(note.attributes("aria-live")).toBe("polite");
        expect(note.text()).toBe("Sjekker registreringsnummeret …");
        expect(note.find("[data-busy-note-spinner]").attributes("aria-hidden")).toBe("true");
    });

    it("turns its spinner only for a reader who has not asked for less motion", () => {
        const note = mountKit(BusyNote);
        expect(note.find("[data-busy-note-spinner]").classes()).toContain("motion-safe:animate-spin");
        expect(note.find("[data-busy-note-spinner]").classes()).not.toContain("animate-spin");
    });

    it("takes its text from the slot, or says the kit's «loading»", () => {
        const slotted = mountKit(BusyNote, { slots: { default: () => "Laster opp 2 av 5 …" } });
        expect(slotted.text()).toBe("Laster opp 2 av 5 …");
        expect(mountKit(BusyNote).text()).toBe("Loading");
    });

    it("stays an empty live region while not busy, so the next text is read", async () => {
        const note = mountKit(BusyNote, { props: { busy: false, label: "Oppdaterer …" } });
        expect(note.attributes("role")).toBe("status");
        expect(note.text()).toBe("");
        expect(note.find("[data-busy-note-spinner]").exists()).toBe(false);
        await note.setProps({ busy: true });
        expect(note.text()).toBe("Oppdaterer …");
    });
});

describe("DetailGlance loading", () => {
    const glance = (props: Record<string, unknown>) => () => h(DetailGlance, props, () => [
        h(DetailGlanceItem, { label: "Til utleie", value: 42, icon: "pi pi-truck" }, { sub: () => "av 61" }),
        h(DetailGlanceItem, { label: "Ledige", value: 7 })
    ]);

    it("keeps the labels, puts a bar in place of each figure, and announces once", () => {
        const wrapper = mountKit({ render: glance({ variant: "cards", loading: true }) });
        const dl = wrapper.find("dl");
        expect(dl.attributes("aria-busy")).toBe("true");
        expect(statusLabels(wrapper.element)).toEqual(["Loading"]);
        expect(wrapper.findAll("dt").map(dt => dt.text())).toEqual(["Til utleie", "Ledige"]);
        expect(wrapper.findAll("dd [data-skeleton-line]")).toHaveLength(3);
        expect(dl.text()).not.toContain("42");
        // A description list holds only its groups (axe: definition-list).
        expect(dl.findAll(":scope > *").every(child => child.element.tagName === "DIV")).toBe(true);
    });

    it("shows the figures once loaded", () => {
        const wrapper = mountKit({ render: glance({ loading: false }) });
        expect(wrapper.find("dl").attributes("aria-busy")).toBeUndefined();
        expect(statusLabels(wrapper.element)).toEqual([]);
        expect(wrapper.find("dl").text()).toContain("42");
        expect(wrapper.find("dl").text()).toContain("av 61");
    });

    it("is quiet inside a SkeletonRegion", () => {
        const wrapper = mountKit({ render: () => h(SkeletonRegion, null, glance({ loading: true })) });
        expect(statusLabels(wrapper.element)).toEqual(["Loading"]);
    });

    it("passes the page's attributes to the list", () => {
        const wrapper = mountKit({ render: glance({ "loading": true, "class": "egen", "data-test": "kpi" }) });
        expect(wrapper.find("dl").classes()).toContain("egen");
        expect(wrapper.find("dl").attributes("data-test")).toBe("kpi");
    });
});

describe("DataTable's table skeleton", () => {
    beforeEach(() => stubMatchMedia());

    type Row = { id: string; name: string };
    const helper = createDataTableColumnHelper<Row>();
    const columns = [
        helper.accessor("name", { header: "Navn" }),
        helper.accessor("id", { header: "Nr." })
    ] as unknown as DataTableColumnDef<Row>[];

    it("is announced once as busy, as the card skeleton is", () => {
        const table = mountKit(DataTable<Row>, { props: { rows: [], columns, isLoading: true, hideSearch: true } });
        const skeleton = table.find("[data-table-skeleton]");
        expect(skeleton.attributes("aria-busy")).toBe("true");
        expect(statusLabels(skeleton.element)).toEqual(["Loading"]);
        expect(skeleton.findAll("thead th")).toHaveLength(2);
    });

    it("is not shown on a refetch while rows are on screen", () => {
        const table = mountKit(DataTable<Row>, { props: { rows: [{ id: "1", name: "Linde H25" }], columns, isLoading: true, hideSearch: true } });
        expect(table.find("[data-table-skeleton]").exists()).toBe(false);
        expect(table.text()).toContain("Linde H25");
    });
});

describe("the shimmer and reduced motion", () => {
    it("theme.css stills every skeleton's sweep for a reader who asked for less motion", () => {
        const theme = readFileSync(join(import.meta.dirname, "../../src/styles/theme.css"), "utf8");
        const reduce = [...theme.matchAll(/@media \(prefers-reduced-motion: reduce\) \{([\s\S]*?)\n\}/g)].map(m => m[1]).join("\n");
        expect(reduce).toMatch(/\.p-skeleton::after\s*\{\s*animation:\s*none;\s*\}/);
    });
});
