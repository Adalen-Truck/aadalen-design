import { describe, expect, it } from "vitest";

import {
    isChipFilter, filterValue, singleValue, isFilterActive, filterSummary, visibleFilterOptions, withFilter,
    isUnsetValue, normalizeFilterValue, clearedValue, clearedFilterValues, declarativeFilterChips,
    activeFilterChips, moreFiltersActiveCount, formatRangeFilter,
    type DataTableFilter, type FilterValues
} from "../src/components/data-table-filters";

const statusFilter: DataTableFilter = {
    key: "status",
    label: "Status",
    options: [
        { label: "All", value: "all" },
        { label: "Open", value: "open" },
        { label: "Shipped", value: "shipped" }
    ]
};

const locationFilter: DataTableFilter = {
    key: "location",
    label: "Location",
    multi: true,
    options: Array.from({ length: 8 }, (_, i) => ({ label: `Loc ${i}`, value: `l${i}` }))
};

describe("isChipFilter", () => {
    it("single-select with few options → chips", () => {
        expect(isChipFilter(statusFilter)).toBe(true);
    });
    it("multi-select → not chips (picker sheet)", () => {
        expect(isChipFilter(locationFilter)).toBe(false);
    });
    it("single-select with many options → not chips", () => {
        expect(isChipFilter({ ...statusFilter, multi: false, options: locationFilter.options })).toBe(false);
    });
});

describe("filterValue / singleValue", () => {
    it("returns empty string when unset", () => {
        expect(filterValue(undefined, "status")).toBe("");
        expect(singleValue({}, "status")).toBe("");
    });
    it("returns a stored single value", () => {
        expect(singleValue({ status: "open" }, "status")).toBe("open");
    });
    it("normalizes an array to its first entry", () => {
        expect(singleValue({ location: ["l1", "l2"] }, "location")).toBe("l1");
        expect(singleValue({ location: [] }, "location")).toBe("");
    });
});

describe("isFilterActive", () => {
    it("inactive when empty", () => {
        expect(isFilterActive({}, statusFilter)).toBe(false);
        expect(isFilterActive({ location: [] }, locationFilter)).toBe(false);
    });
    it("active when a value is present", () => {
        expect(isFilterActive({ status: "open" }, statusFilter)).toBe(true);
        expect(isFilterActive({ location: ["l1"] }, locationFilter)).toBe(true);
    });
});

describe("filterSummary", () => {
    // The pill used to show the selected option alone, so an unset filter with
    // an "all" option read "Alle" — which says nothing about WHICH filter it is.
    it("names the filter while it is unset", () => {
        expect(filterSummary({}, statusFilter)).toBe("Status");
        expect(filterSummary({ status: "" }, statusFilter)).toBe("Status");
        expect(filterSummary({ status: null }, statusFilter)).toBe("Status");
    });
    it("names the filter and its value once set (single)", () => {
        expect(filterSummary({ status: "shipped" }, statusFilter)).toBe("Status: Shipped");
    });
    it("names the filter and its value for a one-item multi selection", () => {
        expect(filterSummary({ location: ["l2"] }, locationFilter)).toBe("Location: Loc 2");
    });
    it("shows a count for a multi selection", () => {
        expect(filterSummary({ location: ["l1", "l2", "l3"] }, locationFilter)).toBe("Location (3)");
    });
    it("falls back to the filter's name when the value's option has not loaded", () => {
        expect(filterSummary({ status: "archived" }, statusFilter)).toBe("Status");
    });
});

describe("unset values", () => {
    // A cleared PrimeVue Select emits null; a page's computed setter passes
    // along whatever it gets. None of these may count as a filter.
    it.each([["empty string", ""], ["null", null], ["undefined", undefined], ["empty array", []], ["array of blanks", ["", null]]])(
        "%s is not set",
        (_, value) => {
            expect(isUnsetValue(value)).toBe(true);
            expect(isFilterActive({ status: value } as FilterValues, statusFilter)).toBe(false);
        }
    );

    it("a real value is set", () => {
        expect(isUnsetValue("open")).toBe(false);
        expect(isUnsetValue(["open"])).toBe(false);
        expect(isUnsetValue(0)).toBe(false);
    });

    it("normalises to the empty string / array", () => {
        expect(normalizeFilterValue(null)).toBe("");
        expect(normalizeFilterValue(undefined)).toBe("");
        expect(normalizeFilterValue(["", "l1", null] as unknown as string[])).toEqual(["l1"]);
        expect(filterValue({ status: null }, "status")).toBe("");
    });

    it("withFilter stores a cleared value as empty, never null", () => {
        expect(withFilter({ status: "open", type: null }, "status", null)).toEqual({ status: "", type: "" });
        expect(withFilter({}, "location", [])).toEqual({ location: [] });
    });
});

describe("clearing", () => {
    it("clears to [] for a multi filter and \"\" for a single one", () => {
        expect(clearedValue(statusFilter)).toBe("");
        expect(clearedValue(locationFilter)).toEqual([]);
    });

    it("clears every declarative filter and keeps the page's own keys", () => {
        expect(clearedFilterValues([statusFilter, locationFilter], { status: "open", location: ["l1"], sort: "price" }))
            .toEqual({ status: "", location: [], sort: "price" });
    });

    it("handles no filters and no values", () => {
        expect(clearedFilterValues(undefined, undefined)).toEqual({});
    });
});

describe("active-filter chips", () => {
    it("one chip per set declarative filter, in declaration order", () => {
        expect(declarativeFilterChips([statusFilter, locationFilter], { location: ["l1", "l2"], status: "open" }))
            .toEqual([
                { key: "status", label: "Status: Open", source: "declarative" },
                { key: "location", label: "Location (2)", source: "declarative" }
            ]);
    });

    it("skips unset filters, blank strings included", () => {
        expect(declarativeFilterChips([statusFilter, locationFilter], { status: "", location: [] })).toEqual([]);
        expect(declarativeFilterChips(undefined, { status: "open" })).toEqual([]);
    });

    it("puts the page's own active filters after the declarative ones", () => {
        const chips = activeFilterChips([statusFilter], { status: "open" }, [{ key: "year", label: "Year: 2015–2020", secondary: true }]);
        expect(chips.map(chip => [chip.key, chip.source])).toEqual([["status", "declarative"], ["year", "page"]]);
        expect(activeFilterChips(undefined, undefined, undefined)).toEqual([]);
    });
});

describe("moreFiltersActiveCount", () => {
    const pageFilters = [
        { key: "year", label: "Year: 2015–2020", secondary: true },
        { key: "price", label: "Price: ≤ 500000", secondary: true },
        { key: "chip", label: "Visible" }
    ];

    it("counts the page's secondary filters", () => {
        expect(moreFiltersActiveCount(undefined, pageFilters)).toBe(2);
        expect(moreFiltersActiveCount(undefined, undefined)).toBe(0);
    });

    it("prefers the page's own count, never below zero", () => {
        expect(moreFiltersActiveCount(5, pageFilters)).toBe(5);
        expect(moreFiltersActiveCount(-1, pageFilters)).toBe(0);
    });
});

describe("formatRangeFilter", () => {
    it("both ends", () => {
        expect(formatRangeFilter("2015", "2020")).toBe("2015–2020");
        expect(formatRangeFilter(2015, 2020)).toBe("2015–2020");
    });
    it("one end", () => {
        expect(formatRangeFilter("2015", "")).toBe("≥ 2015");
        expect(formatRangeFilter(null, " 2020 ")).toBe("≤ 2020");
    });
    it("neither end", () => {
        expect(formatRangeFilter("", undefined)).toBe("");
    });
});

describe("withFilter", () => {
    it("immutably sets one key", () => {
        const before = { status: "open" };
        const after = withFilter(before, "type", "machine");
        expect(after).toEqual({ status: "open", type: "machine" });
        expect(before).toEqual({ status: "open" }); // unchanged
    });
    it("handles an undefined base", () => {
        expect(withFilter(undefined, "status", "open")).toEqual({ status: "open" });
    });
});

describe("visibleFilterOptions", () => {
    const counted: DataTableFilter = {
        key: "status",
        label: "Status",
        options: [
            { label: "Open", value: "open", count: 0 },
            { label: "Shipped", value: "shipped", count: 3 },
            { label: "Draft", value: "draft" }
        ]
    };

    it("drops zero-count options by default", () => {
        expect(visibleFilterOptions(counted, { status: "" }).map(o => o.value)).toEqual(["shipped", "draft"]);
    });

    it("keeps the selected option even at zero", () => {
        expect(visibleFilterOptions(counted, { status: "open" }).map(o => o.value)).toEqual(["open", "shipped", "draft"]);
    });

    it("keeps every selected value of a multi filter", () => {
        const multi: DataTableFilter = { ...counted, key: "loc", multi: true };
        expect(visibleFilterOptions(multi, { loc: ["open"] }).map(o => o.value)).toEqual(["open", "shipped", "draft"]);
    });

    it("can be switched off per filter", () => {
        expect(visibleFilterOptions({ ...counted, hideEmpty: false }, {}).map(o => o.value)).toEqual(["open", "shipped", "draft"]);
    });
});
