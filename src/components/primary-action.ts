/** Below this the page counts as at its top, and the floating action is unfolded. */
export const FOLD_TOP_PX = 64;
/**
 * How far a scroll must run in one direction before the action folds or opens
 * (0.18.0, as in @memento/ui's FloatingAction). It used to flip on any 6px
 * step, so a momentum scroll's last small events, or a thumb resting on the
 * screen, folded and opened it in turn: the jitter seen in the portal.
 */
export const FOLD_TRAVEL_PX = 24;

/** One page scroll's run: where it is (`top`), and where its current direction began (`start`). */
export interface ScrollRun { top: number; start: number }

/**
 * The run after a scroll to `top`. `top` is clamped to the page's range
 * (`0`..`max`), so the rubber band at either end (iOS scrolls past it and
 * back) is no movement at all; a turn starts a new run where it turned.
 */
export function scrollRun (run: ScrollRun | undefined, top: number, max = Number.POSITIVE_INFINITY): ScrollRun {
    const at = Math.min(Math.max(top, 0), Math.max(max, 0));
    if (!run) return { top: at, start: at };
    const was = Math.sign(run.top - run.start);
    const now = Math.sign(at - run.top);
    const turned = now !== 0 && was !== 0 && now !== was;
    return { top: at, start: turned ? run.top : run.start };
}

/**
 * Whether MobilePrimaryAction is folded to its icon, given where the page is
 * (`y`) and where the current run in one direction started (`start`, see
 * `scrollRun`): unfolded near the top; a run of more than `FOLD_TRAVEL_PX` down
 * folds it, as far up opens it; anything shorter changes nothing.
 */
export function foldOnScroll (y: number, start: number, folded: boolean): boolean {
    if (y < FOLD_TOP_PX) return false;
    const moved = y - start;
    if (moved > FOLD_TRAVEL_PX) return true;
    if (moved < -FOLD_TRAVEL_PX) return false;
    return folded;
}
