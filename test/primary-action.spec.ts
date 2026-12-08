import { describe, expect, it } from "vitest";

import { FOLD_JITTER_PX, FOLD_TOP_PX, foldOnScroll } from "../src/components/primary-action";

describe("the floating primary action folds while the page scrolls down", () => {
    it("is unfolded near the top, whatever the direction", () => {
        expect(foldOnScroll(FOLD_TOP_PX - 1, 0, true)).toBe(false);
        expect(foldOnScroll(10, 300, true)).toBe(false);
    });

    it("folds scrolling down past the top", () => {
        expect(foldOnScroll(200, 100, false)).toBe(true);
    });

    it("unfolds scrolling back up", () => {
        expect(foldOnScroll(300, 400, true)).toBe(false);
    });

    it("ignores a few pixels of jitter either way", () => {
        expect(foldOnScroll(200 + FOLD_JITTER_PX, 200, false)).toBe(false);
        expect(foldOnScroll(200 - FOLD_JITTER_PX, 200, true)).toBe(true);
    });
});
