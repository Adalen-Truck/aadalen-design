import type { DetailStatusTone } from "../types/detail";

/**
 * Callout's look, as data (the node suite covers it; .vue files are not
 * instrumented): one tinted surface per tone, and the icon a tone says by
 * default.
 */

export const CALLOUT_SURFACES: Record<DetailStatusTone, string> = {
    info: "bg-status-info-bg text-status-info-fg",
    ok: "bg-status-ok-bg text-status-ok-fg",
    warn: "bg-status-warn-bg text-status-warn-fg",
    danger: "bg-status-danger-bg text-status-danger-fg",
    neutral: "bg-sunken text-text-2"
};

export const CALLOUT_ICONS: Record<DetailStatusTone, string> = {
    info: "pi pi-info-circle",
    ok: "pi pi-check-circle",
    warn: "pi pi-exclamation-triangle",
    danger: "pi pi-times-circle",
    neutral: "pi pi-info-circle"
};

/** `icon`: a PrimeIcons class, `false` for none, or unset for the tone's own. */
export function calloutView (tone: DetailStatusTone, icon?: string | false): { surface: string; icon: string | null } {
    return {
        surface: CALLOUT_SURFACES[tone],
        icon: icon === false ? null : icon ?? CALLOUT_ICONS[tone]
    };
}
