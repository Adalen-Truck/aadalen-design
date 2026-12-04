import { describe, expect, it } from "vitest";
import { nextTick } from "vue";

import {
    LIST_ROW_FIGURE_REM, LIST_ROW_FIGURE_WIDTH_CLASS, LIST_ROW_FOLD_STEPS, LIST_ROW_TEXT_ROOM_REM,
    createListRowRegistry, listRowBudget, listRowFoldAttrs, listRowFoldStep, listRowGridClass, listRowRail,
    type ListRowColumn
} from "../src/components/list/list-row";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const md: ListRowColumn = { width: "md", repeatsMeta: false };

describe("listRowRail", () => {
    it("paints the status marks, keeps an empty rail for neutral, and drops it for none", () => {
        expect(listRowRail("warn")).toBe("bg-status-warn-mark");
        expect(listRowRail("ok")).toBe("bg-status-ok-mark");
        expect(listRowRail("info")).toBe("bg-status-info-mark");
        expect(listRowRail("danger")).toBe("bg-status-danger-mark");
        expect(listRowRail("neutral")).toBe("bg-transparent");
        expect(listRowRail("none")).toBeNull();
    });
});

describe("listRowBudget", () => {
    it("is nothing for a card with no columns", () => {
        expect(listRowBudget([], false)).toEqual({ primary: 0, secondary: 0 });
    });

    it("adds each column's width and the gap before it, and the status column", () => {
        expect(listRowBudget([md], true)).toEqual({ primary: 7.5 + 1 + 9 + 1, secondary: 0 });
        expect(listRowBudget([md, md], true).primary).toBe(27);
        expect(listRowBudget([], true).primary).toBe(10);
    });

    it("keeps repeats-meta columns apart: they never fold, so they never push the fold point", () => {
        const columns: ListRowColumn[] = [
            { width: "xs", repeatsMeta: true },
            { width: "md", repeatsMeta: true },
            { width: "xl", repeatsMeta: true },
            { width: "lg", repeatsMeta: false }
        ];
        expect(listRowBudget(columns, false)).toEqual({ primary: 10, secondary: 5.5 + 8.5 + 11 });
    });

    it("has a width, and a literal wide-only class, for every figure size", () => {
        for (const width of Object.keys(LIST_ROW_FIGURE_REM) as (keyof typeof LIST_ROW_FIGURE_REM)[]) {
            // Tailwind's spacing step is 0.25rem: w-30 is 7.5rem.
            const step = Number(/w-(\d+)/.exec(LIST_ROW_FIGURE_WIDTH_CLASS[width])?.[1]);
            expect(step / 4, width).toBe(LIST_ROW_FIGURE_REM[width]);
            expect(LIST_ROW_FIGURE_WIDTH_CLASS[width]).toMatch(/^list-row-wide:/);
        }
    });
});

describe("the fold step", () => {
    it("rounds the width a card needs up to the next step, and past the last one means never", () => {
        expect(listRowFoldStep(21)).toBe(24);
        expect(listRowFoldStep(24)).toBe(24);
        expect(listRowFoldStep(39)).toBe(40);
        expect(listRowFoldStep(68)).toBe(68);
        expect(listRowFoldStep(68.5)).toBeUndefined();
    });

    it("writes the fold step for the primary columns, and the full step only with repeats-meta columns", () => {
        // One figure and a status: 21 + 18.5 = 39.5rem, so it folds below 40rem.
        expect(listRowFoldAttrs(listRowBudget([md], true))).toEqual({ "data-list-row-fold": "40", "data-list-row-full": undefined });
        // Two figures and a status: 48rem → 48.
        expect(listRowFoldAttrs(listRowBudget([md, md], true))["data-list-row-fold"]).toBe("48");
        // The marketplace: the price folds at 32rem, the year/hours/place columns join at 56rem.
        expect(listRowFoldAttrs({ primary: 10, secondary: 24.5 })).toEqual({ "data-list-row-fold": "32", "data-list-row-full": "56" });
        // Columns too wide to ever fit: no step, so always folded.
        expect(listRowFoldAttrs({ primary: 60, secondary: 0 })["data-list-row-fold"]).toBeUndefined();
        expect(listRowFoldAttrs({ primary: 10, secondary: 60 })["data-list-row-full"]).toBeUndefined();
    });

    it("keeps theme.css's variants and the steps in step", () => {
        const theme = readFileSync(join(__dirname, "..", "src", "styles", "theme.css"), "utf8");
        for (const variant of ["list-row-wide", "list-row-folded", "list-row-full"]) {
            const block = new RegExp(`@custom-variant ${variant} \\{([\\s\\S]*?)\\n\\}`).exec(theme)?.[1] ?? "";
            const steps = [...block.matchAll(/\[data-list-row-(?:fold|full)="(\d+)"\]/g)].map(match => Number(match[1]));
            expect(steps, variant).toEqual([...LIST_ROW_FOLD_STEPS]);
            for (const step of steps) expect(block, `${variant} ${step}`).toContain(`${step}rem`);
        }
        expect(LIST_ROW_TEXT_ROOM_REM).toBeLessThan(LIST_ROW_FOLD_STEPS[0]);
    });
});

describe("listRowGridClass", () => {
    it("puts the columns in a second row when folded and a column of their own when wide", () => {
        const both = listRowGridClass(true, true);
        expect(both).toContain("'lead_text_trail'_'lead_cols_trail'");
        expect(both).toContain("list-row-wide:[grid-template-areas:'lead_text_cols_trail']");
    });

    it("leaves out the lead and the columns a card does not have", () => {
        expect(listRowGridClass(true, false)).not.toMatch(/_cols_|list-row-wide/);
        expect(listRowGridClass(false, true)).not.toContain("lead");
        expect(listRowGridClass(false, true)).toContain("list-row-wide:[grid-template-areas:'text_cols_trail']");
        expect(listRowGridClass(false, false)).toBe("grid-cols-[minmax(0,1fr)_auto] [grid-template-areas:'text_trail']");
    });
});

describe("the column registry", () => {
    it("counts the figures registered, follows their props, and forgets one that leaves", async () => {
        const registry = createListRowRegistry();
        let width: ListRowColumn["width"] = "md";
        const leaveFirst = registry.register(() => ({ width, repeatsMeta: false }));
        registry.register(() => ({ width: "xs", repeatsMeta: true }));

        expect(registry.columns.value).toEqual([{ width: "md", repeatsMeta: false }, { width: "xs", repeatsMeta: true }]);

        leaveFirst();
        await nextTick();
        expect(registry.columns.value).toEqual([{ width: "xs", repeatsMeta: true }]);

        width = "lg";
        const leaveAgain = registry.register(() => ({ width, repeatsMeta: false }));
        expect(registry.columns.value.map(column => column.width)).toEqual(["xs", "lg"]);
        leaveAgain();
        expect(registry.columns.value).toHaveLength(1);
    });
});
