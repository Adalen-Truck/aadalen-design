import type { InjectionKey } from "vue";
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

/** How a DetailGlance draws its items: a hairline strip, or one card each. */
export type DetailGlanceVariant = "strip" | "cards";
export const DETAIL_GLANCE_VARIANT: InjectionKey<DetailGlanceVariant> = Symbol("DetailGlanceVariant");
/** An item outside a DetailGlance draws as the strip's. */
export const DETAIL_GLANCE_CARD_FALLBACK: DetailGlanceVariant = "strip";

/**
 * A key-figure card's surface (`variant="cards"`), as TryggJobb's summary
 * cards: a figure with a status tone is tinted and its label and figure take
 * the tone's text colour; a neutral or accent one is a plain card.
 */
export const GLANCE_CARD_CLASS: Record<DetailGlanceTone, string> = {
    accent: "bg-paper border-border",
    ok: "bg-status-ok-bg border-status-ok-bg text-status-ok-fg",
    warn: "bg-status-warn-bg border-status-warn-bg text-status-warn-fg",
    danger: "bg-status-danger-bg border-status-danger-bg text-status-danger-fg",
    info: "bg-status-info-bg border-status-info-bg text-status-info-fg",
    neutral: "bg-paper border-border"
};
