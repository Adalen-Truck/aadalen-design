import { describe, expect, it } from "vitest";
import { reactive } from "vue";

import { useFirstUse, type FirstUseState } from "../src/composables/useFirstUse";

function makeState (overrides: Partial<FirstUseState> = {}): FirstUseState {
    return reactive({ isLoading: false, isError: false, isEmpty: true, isNarrowed: false, ...overrides });
}

describe("useFirstUse", () => {
    it("is true for a loaded, empty list that nothing narrows", () => {
        expect(useFirstUse(() => makeState()).value).toBe(true);
    });

    it.each([
        ["loading", { isLoading: true }],
        ["failed", { isError: true }],
        ["not empty", { isEmpty: false }],
        ["narrowed by a search or filter", { isNarrowed: true }]
    ] as const)("is false while the list is %s", (_, overrides) => {
        expect(useFirstUse(() => makeState(overrides)).value).toBe(false);
    });

    it("stays false once the reader has searched or filtered, even after clearing it", () => {
        const state = makeState();
        const firstUse = useFirstUse(() => state);
        expect(firstUse.value).toBe(true);

        state.isNarrowed = true;
        expect(firstUse.value).toBe(false);

        // Cleared, and the server-searched list still shows the last (empty) page.
        state.isNarrowed = false;
        expect(firstUse.value).toBe(false);
    });

    it("latches a search typed and cleared within one tick", () => {
        const state = makeState();
        const firstUse = useFirstUse(() => state);
        state.isNarrowed = true;
        state.isNarrowed = false;
        expect(firstUse.value).toBe(false);
    });

    it("latches when the list opens already narrowed", () => {
        const state = makeState({ isNarrowed: true });
        const firstUse = useFirstUse(() => state);
        state.isNarrowed = false;
        expect(firstUse.value).toBe(false);
    });

    it("becomes true when a populated list loads empty without ever being narrowed", () => {
        const state = makeState({ isLoading: true, isEmpty: true });
        const firstUse = useFirstUse(() => state);
        expect(firstUse.value).toBe(false);
        state.isLoading = false;
        expect(firstUse.value).toBe(true);
    });
});
