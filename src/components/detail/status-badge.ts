import type { DetailStatusTone } from "../../types/detail";

/**
 * DetailStatusBadge's look, as data (the node suite covers it; .vue files are
 * not instrumented). The one status badge in the app: every list row, detail
 * subline and table cell says a status this way.
 */

/** What carries the tone: the tone's icon (the default), or a dot for dense tables. */
export type StatusBadgeMark = "icon" | "dot";

/** `md` is 25px tall, for detail sublines and list-row status columns; `sm` is 21px, for dense rows and table cells. */
export type StatusBadgeSize = "md" | "sm";

export const STATUS_BADGE_ICONS: Record<DetailStatusTone, string | null> = {
    ok: "pi pi-check",
    warn: "pi pi-exclamation-circle",
    info: "pi pi-clock",
    danger: "pi pi-times-circle",
    neutral: null
};

/**
 * A status's fill: its colour pair (pale `-bg`, dark `-fg`) inside a hairline
 * of its own `-fg` at 25%, the house's subtle status border. The mark — icon
 * or dot — takes the text colour. Neutral has no pair; see statusBadgeView.
 */
export const STATUS_BADGE_FILLS: Record<Exclude<DetailStatusTone, "neutral">, string> = {
    ok: "bg-status-ok-bg text-status-ok-fg inset-ring inset-ring-status-ok-fg/25",
    warn: "bg-status-warn-bg text-status-warn-fg inset-ring inset-ring-status-warn-fg/25",
    info: "bg-status-info-bg text-status-info-fg inset-ring inset-ring-status-info-fg/25",
    danger: "bg-status-danger-bg text-status-danger-fg inset-ring inset-ring-status-danger-fg/25"
};

export type StatusBadgeView = {
    /** The badge's own classes: size, and filled, outlined or faint. */
    badge: string
    /** A PrimeIcons class to show, when the mark is an icon. */
    icon: string | null
    /** The dot's classes, when the mark is a dot. */
    dot: string | null
    /** The icon's classes (size, and colour when it is not the text's). */
    iconClass: string
};

/**
 * How a badge renders. A status is filled with its colour pair. A neutral one
 * has no colour to fill with: with no icon asked for it gets a faint fill and
 * reads as a category, not a state; with an icon or a dot it is outlined, the
 * mark in the muted text tone. A dot is always drawn when asked for, neutral
 * too (grey), because a dot column in a table must not have gaps.
 */
export function statusBadgeView (input: {
    tone: DetailStatusTone
    icon?: string
    mark?: StatusBadgeMark
    size?: StatusBadgeSize
}): StatusBadgeView {
    const mark = input.mark ?? "icon";
    const size = input.size ?? "md";
    const icon = mark === "icon" ? input.icon ?? STATUS_BADGE_ICONS[input.tone] : null;
    const neutral = input.tone === "neutral";

    const sizing = size === "sm"
        ? "gap-1 px-2 text-[11.5px] leading-[21px]"
        : "gap-1.5 px-2.5 text-[12.5px] leading-[25px]";
    let surface: string;
    if (!neutral) surface = STATUS_BADGE_FILLS[input.tone as Exclude<DetailStatusTone, "neutral">];
    else if (mark === "icon" && icon === null) surface = "bg-text/7 text-text-2";
    else surface = "bg-paper text-text shadow-[inset_0_0_0_1px_var(--color-border)]";

    return {
        badge: `${sizing} ${surface}`,
        icon,
        dot: mark === "dot" ? `size-1.5 shrink-0 self-center rounded-full ${neutral ? "bg-text-3" : "bg-current"}` : null,
        iconClass: `self-center ${size === "sm" ? "text-[10px]" : "text-[11px]"}${neutral ? " text-text-3" : ""}`
    };
}
