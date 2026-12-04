import { describe, expect, it } from "vitest";

import { visibleChips } from "../src/components/filter-chips-visibility";

/**
 * A filter row that shows chips matching nothing is mostly noise — "Krever
 * oppfølging 0" on every machine page, "Utløpt 0" on every skills page. But
 * hiding them naively strands people, so the two exceptions below matter more
 * than the rule.
 */

type Chip = { value: string; count?: number };

const chips = (...options: Chip[]) => options;
const values = (options: Chip[]) => options.map(o => o.value);

const ALL = { value: "all", count: 12 };

describe("visibleChips", () => {
    it("returns everything untouched when hiding is off", () => {
        const options = chips(ALL, { value: "expired", count: 0 });

        expect(values(visibleChips<string, Chip>(options, "all", false))).toEqual(["all", "expired"]);
    });

    it("drops chips that match nothing", () => {
        const options = chips(ALL, { value: "expired", count: 0 }, { value: "missing", count: 3 });

        expect(values(visibleChips<string, Chip>(options, "all", true))).toEqual(["all", "missing"]);
    });

    /**
     * The failure that makes naive hiding worse than the noise: counts do not
     * move while someone types, but they do move on a refetch. Hiding the chip
     * that is currently selected leaves an empty list with no visible reason
     * for it and nothing to click to undo it.
     */
    it("never hides the active chip, even at zero", () => {
        const options = chips(ALL, { value: "expired", count: 0 });

        expect(values(visibleChips<string, Chip>(options, "expired", true))).toEqual(["all", "expired"]);
    });

    /**
     * The reset chip is the way back. It reads zero only when the whole
     * collection is empty — and at that point the page's empty state should be
     * doing the talking, not a vanished filter row.
     */
    it("never hides the first chip, which is the reset", () => {
        const options = chips({ value: "all", count: 0 }, { value: "expired", count: 0 });

        expect(values(visibleChips<string, Chip>(options, "expired", true))).toEqual(["all", "expired"]);
    });

    it("keeps the reset reachable when a filter is active and everything is empty", () => {
        const options = chips({ value: "all", count: 0 }, { value: "expired", count: 0 }, { value: "missing", count: 0 });

        // Both the way back and the active filter survive; the rest go.
        expect(values(visibleChips<string, Chip>(options, "expired", true))).toEqual(["all", "expired"]);
    });

    /**
     * A count is an optional promise about the whole set. Pages that cannot make
     * it honestly omit it (MarketplacePage: server-paginated, no per-bucket
     * tally). Absence of a number is not evidence of absence of matches, so an
     * uncounted chip must never be hidden.
     */
    it("keeps chips that carry no count at all", () => {
        const options = chips(ALL, { value: "under-100k" }, { value: "over-100k" });

        expect(values(visibleChips<string, Chip>(options, "all", true))).toEqual(["all", "under-100k", "over-100k"]);
    });

    it("does not mutate the array it is given", () => {
        const options = chips(ALL, { value: "expired", count: 0 });
        visibleChips<string, Chip>(options, "all", true);

        expect(values(options)).toEqual(["all", "expired"]);
    });

    // Counts arrive asynchronously on both pages that use this. Before they
    // land every chip is undefined-counted, so the row must render in full
    // rather than collapsing to one chip and then expanding again.
    it("shows the whole row before counts have loaded", () => {
        const options = chips({ value: "all" }, { value: "followUp" }, { value: "noAgreement" });

        expect(values(visibleChips<string, Chip>(options, "all", true))).toEqual(["all", "followUp", "noAgreement"]);
    });
});

/**
 * The same rule serves controls that have no "all" entry — the DataTable's
 * declarative filters, where clearing the control is the way back — and
 * multi-selects, where every chosen value has to stay reachable.
 */
describe("visibleChips without a reset option", () => {
    it("hides the first option too when keepFirst is off", () => {
        const options = chips({ value: "open", count: 0 }, { value: "shipped", count: 4 });

        expect(values(visibleChips<string, Chip>(options, "", true, { keepFirst: false }))).toEqual(["shipped"]);
    });

    it("still keeps the selected option at zero", () => {
        const options = chips({ value: "open", count: 0 }, { value: "shipped", count: 4 });

        expect(values(visibleChips<string, Chip>(options, "open", true, { keepFirst: false }))).toEqual(["open", "shipped"]);
    });

    it("keeps every selected value of a multi-select", () => {
        const options = chips({ value: "l1", count: 0 }, { value: "l2", count: 0 }, { value: "l3", count: 2 }, { value: "l4", count: 0 });

        expect(values(visibleChips<string, Chip>(options, ["l1", "l4"], true, { keepFirst: false }))).toEqual(["l1", "l3", "l4"]);
    });

    it("leaves uncounted options alone", () => {
        const options = chips({ value: "a" }, { value: "b", count: 0 });

        expect(values(visibleChips<string, Chip>(options, "", true, { keepFirst: false }))).toEqual(["a"]);
    });
});
