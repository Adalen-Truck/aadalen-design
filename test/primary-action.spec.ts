import { describe, expect, it } from "vitest";

import { FOLD_TOP_PX, FOLD_TRAVEL_PX, foldOnScroll, scrollRun } from "../src/components/primary-action";

describe("the floating primary action folds after a run down, opens after one up (0.18.0)", () => {
    it("is unfolded near the top, whatever the direction", () => {
        expect(foldOnScroll(FOLD_TOP_PX - 1, 0, true)).toBe(false);
        expect(foldOnScroll(10, 300, true)).toBe(false);
    });

    it("folds after a run down past the top, and opens after a run back up", () => {
        expect(foldOnScroll(200, 100, false)).toBe(true);
        expect(foldOnScroll(300, 400, true)).toBe(false);
    });

    it("ignores a run shorter than FOLD_TRAVEL_PX either way", () => {
        expect(foldOnScroll(200 + FOLD_TRAVEL_PX, 200, false)).toBe(false);
        expect(foldOnScroll(200 - FOLD_TRAVEL_PX, 200, true)).toBe(true);
    });
});

describe("scrollRun", () => {
    it("keeps its start while the scroll goes one way, and starts again where it turns", () => {
        let run = scrollRun(undefined, 100);
        expect(run).toEqual({ top: 100, start: 100 });
        run = scrollRun(run, 110);
        run = scrollRun(run, 130);
        expect(run).toEqual({ top: 130, start: 100 });
        run = scrollRun(run, 120);
        expect(run).toEqual({ top: 120, start: 130 });
    });

    it("reads iOS's rubber band at either end as no movement", () => {
        let run = scrollRun(undefined, 480, 500);
        run = scrollRun(run, 500, 500);
        run = scrollRun(run, 560, 500);
        expect(run).toEqual({ top: 500, start: 480 });
        run = scrollRun(run, 500, 500);
        expect(run).toEqual({ top: 500, start: 480 });
        expect(scrollRun(undefined, -40).top).toBe(0);
    });

    it("folds only after a run, through many small events, and a momentum scroll's last steps back leave it", () => {
        let run = scrollRun(undefined, 100);
        let folded = false;
        for (const top of [104, 108, 112, 116, 120]) {
            run = scrollRun(run, top);
            folded = foldOnScroll(run.top, run.start, folded);
        }
        expect(folded).toBe(false);
        for (const top of [124, 128]) {
            run = scrollRun(run, top);
            folded = foldOnScroll(run.top, run.start, folded);
        }
        expect(folded).toBe(true);
        run = scrollRun(run, 126);
        folded = foldOnScroll(run.top, run.start, folded);
        expect(folded).toBe(true);
    });
});
