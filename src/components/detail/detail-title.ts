/**
 * The title block of a page with a parent, shared by DetailPageLayout (record
 * pages) and PageLayout's phone header for a flow page with a parent, so the
 * two read as one kind of screen.
 */

/** The h1: the handoff's title — display face, 26px/600, 24px on a phone. */
export const DETAIL_TITLE_CLASS = "font-display text-[26px] font-semibold leading-[1.2] tracking-[-0.025em] mobile:text-2xl";

/**
 * The phone's subline under the h1: badge · reference · context, on one text
 * baseline. Baseline rather than centre: a badge, a mono reference and text are
 * different faces and sizes, and centring their boxes leaves the words ~1.5px
 * apart. It keeps to one line by content, not by clipping — a page hides what
 * does not fit a phone (`mobile:hidden`) rather than lose it to an ellipsis.
 */
export const DETAIL_PHONE_SUBLINE_CLASS = "mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-[13.5px] text-text-3";
