import type { DetailStatusTone } from "../../types/detail";

/** A key figure's tone: a status, or the accent for one that only counts. */
export type DetailGlanceTone = DetailStatusTone | "accent";

/**
 * The colour of a key figure's icon. Only the icon carries the tone: the figure
 * stays in the text colour, so a strip of four reads as one row of facts, not
 * four alarms, and the label says what the colour means.
 */
export const GLANCE_ICON_CLASS: Record<DetailGlanceTone, string> = {
    accent: "text-accent",
    ok: "text-status-ok-fg",
    warn: "text-status-warn-fg",
    danger: "text-status-danger-fg",
    info: "text-status-info-fg",
    neutral: "text-text-3"
};
