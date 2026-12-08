import type { ComputedRef, InjectionKey } from "vue";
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
/** The glance's figures are loading (DetailGlance `loading`): each item draws a bar for its figure. */
export const DETAIL_GLANCE_LOADING: InjectionKey<ComputedRef<boolean>> = Symbol("DetailGlanceLoading");

/**
 * The square behind a key-figure card's icon (`variant="cards"`), as TryggJobb's
 * summary cards draw it: the card itself stays white, and only this square and the
 * icon in it carry the tone (0.12.0; until then the whole card was tinted).
 */
export const GLANCE_TILE_CLASS: Record<DetailGlanceTone, string> = {
    accent: "bg-accent-soft",
    ok: "bg-status-ok-bg",
    warn: "bg-status-warn-bg",
    danger: "bg-status-danger-bg",
    info: "bg-status-info-bg",
    neutral: "bg-sunken"
};
