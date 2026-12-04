import { describe, expect, it } from "vitest";
import { ref } from "vue";

import { useCompactSearch } from "../src/composables/useCompactSearch";

describe("useCompactSearch", () => {
    it("starts collapsed by default", () => {
        const { expanded } = useCompactSearch(ref(""));
        expect(expanded.value).toBe(false);
    });

    it("honours initialExpanded", () => {
        const { expanded } = useCompactSearch(ref(""), { initialExpanded: true });
        expect(expanded.value).toBe(true);
    });

    it("expands on trigger", () => {
        const { expanded, expand } = useCompactSearch(ref(""));
        expand();
        expect(expanded.value).toBe(true);
    });

    it("auto-collapses on blur when the query is empty", () => {
        const query = ref("");
        const { expanded, expand, handleBlur } = useCompactSearch(query);
        expand();
        handleBlur();
        expect(expanded.value).toBe(false);
    });

    it("stays expanded on blur when the query is non-empty", () => {
        const query = ref("forklift");
        const { expanded, expand, handleBlur } = useCompactSearch(query);
        expand();
        handleBlur();
        expect(expanded.value).toBe(true);
    });

    it("treats whitespace-only as empty when deciding to collapse", () => {
        const query = ref("   ");
        const { expanded, expand, handleBlur } = useCompactSearch(query);
        expand();
        handleBlur();
        expect(expanded.value).toBe(false);
    });

    it("clear() resets the query and collapses", () => {
        const query = ref("forklift");
        const { expanded, expand, clear } = useCompactSearch(query);
        expand();
        clear();
        expect(query.value).toBe("");
        expect(expanded.value).toBe(false);
    });
});
