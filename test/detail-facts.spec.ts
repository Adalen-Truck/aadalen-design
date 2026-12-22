import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * A bare `grid` has one implicit `auto` track that grows to its widest item's
 * content: a long value then widens the whole list past its column, and the
 * values' `truncate` never takes hold (0.17.3, the portal's customer side
 * column). Every layout's grid names its columns, with a `minmax(0, …)` track.
 */
describe("DetailFacts", () => {
    const source = readFileSync(join(__dirname, "../src/components/detail/DetailFacts.vue"), "utf8");
    const layouts = [...source.matchAll(/'([^']*\bgrid\b[^']*)':\s*layout === '(\w+)'/g)];

    it("has a class for each of its three layouts", () => {
        expect(layouts.map(([, , layout]) => layout).sort()).toEqual(["grid", "rows", "stack"]);
    });

    it("gives every layout's grid a column template that may shrink", () => {
        for (const [, classes, layout] of layouts) {
            expect(classes, layout).toMatch(/grid-cols-\[[^\]]*minmax\(0,/);
        }
    });
});
