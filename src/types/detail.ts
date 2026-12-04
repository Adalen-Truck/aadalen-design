import type { RouteLocationRaw } from "vue-router";

/** One step of a detail page's topbar trail (DetailPageLayout `crumbs`). */
export type DetailCrumb = {
    label: string
    /** Omit for the current page (always the last crumb). */
    to?: RouteLocationRaw
};

/** Status tones of DetailStatusBadge. */
export type DetailStatusTone = "ok" | "warn" | "info" | "danger" | "neutral";

/** One step of a DetailTracker. */
export type DetailTrackerStep = {
    key: string
    label: string
    state: "done" | "now" | "todo"
    /** The current step waits on the reader: drawn in warn, not the accent. */
    attention?: boolean
    note?: string
};
