/** Below this the page counts as at its top, and the floating action is unfolded. */
export const FOLD_TOP_PX = 64;
/** Scroll smaller than this either way is jitter, and changes nothing. */
export const FOLD_JITTER_PX = 6;

/**
 * Whether MobilePrimaryAction is folded to its icon after the page scrolled
 * from `lastY` to `y`: folded while the reader scrolls down, unfolded when they
 * scroll back up or reach the top.
 */
export function foldOnScroll (y: number, lastY: number, folded: boolean): boolean {
    if (y < FOLD_TOP_PX) return false;
    if (y > lastY + FOLD_JITTER_PX) return true;
    if (y < lastY - FOLD_JITTER_PX) return false;
    return folded;
}
