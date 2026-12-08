import { describe, expect, it } from "vitest";

import { STATUS_BADGE_FILLS, STATUS_BADGE_ICONS, statusBadgeView } from "../src/components/detail/status-badge";
import { CALLOUT_ICONS, calloutView } from "../src/components/callout";
import { cardListClass } from "../src/components/data-table-state";

describe("statusBadgeView (DetailStatusBadge, the one badge)", () => {
    it("fills a status with its colour pair and marks it with the tone's own icon, in the text colour", () => {
        const view = statusBadgeView({ tone: "warn" });
        expect(view.icon).toBe(STATUS_BADGE_ICONS.warn);
        expect(view.badge).toContain(STATUS_BADGE_FILLS.warn);
        expect(view.badge).toContain("bg-status-warn-bg text-status-warn-fg");
        expect(view.badge).toContain("inset-ring-status-warn-fg/25");
        expect(view.badge).not.toContain("bg-paper");
        // No colour of its own: the icon inherits the badge's dark text.
        expect(view.iconClass).not.toMatch(/text-(status|text)-/);
        expect(view.badge).toContain("leading-[22px]");
        expect(view.dot).toBeNull();
    });

    it.each(["ok", "warn", "info", "danger"] as const)("gives %s its own pair", tone => {
        expect(statusBadgeView({ tone }).badge).toContain(`bg-status-${tone}-bg text-status-${tone}-fg`);
    });

    it("takes an icon that says more, in place of the tone's", () => {
        expect(statusBadgeView({ tone: "info", icon: "pi pi-send" }).icon).toBe("pi pi-send");
    });

    it("gives an unmarked neutral status a faint fill, having no colour pair", () => {
        const view = statusBadgeView({ tone: "neutral" });
        expect(view.icon).toBeNull();
        expect(view.badge).toContain("bg-text/7");
        expect(view.badge).not.toContain("shadow-");
        // With an icon, a neutral status is outlined, the icon muted.
        const marked = statusBadgeView({ tone: "neutral", icon: "pi pi-ban" });
        expect(marked.badge).toContain("bg-paper");
        expect(marked.badge).toContain("shadow-");
        expect(marked.iconClass).toContain("text-text-3");
    });

    it("draws a dot instead of an icon for dense tables — neutral too, so a column has no gaps", () => {
        const view = statusBadgeView({ tone: "danger", mark: "dot" });
        expect(view.icon).toBeNull();
        expect(view.badge).toContain(STATUS_BADGE_FILLS.danger);
        expect(view.dot).toContain("bg-current");
        expect(view.dot).toContain("rounded-full");
        const neutral = statusBadgeView({ tone: "neutral", mark: "dot" });
        expect(neutral.dot).toContain("bg-text-3");
        expect(neutral.badge).toContain("shadow-");
    });

    it("comes in a compact size for dense rows", () => {
        const view = statusBadgeView({ tone: "ok", size: "sm" });
        expect(view.badge).toContain("leading-[20px]");
        // The same 12px text as the default size (the text floor): it is the
        // line and the padding that are compact.
        expect(view.badge).toContain("text-xs");
        expect(view.iconClass).toContain("text-[10px]");
    });
});

describe("calloutView (Callout, the one tinted note)", () => {
    it("tints with the status pair and gives each tone its own icon", () => {
        expect(calloutView("ok")).toEqual({ surface: "bg-status-ok-bg text-status-ok-fg", icon: CALLOUT_ICONS.ok });
        expect(calloutView("warn").icon).toBe("pi pi-exclamation-triangle");
        expect(calloutView("neutral").surface).toBe("bg-sunken text-text-2");
    });

    it("takes a more precise icon, or none", () => {
        expect(calloutView("neutral", "pi pi-key").icon).toBe("pi pi-key");
        expect(calloutView("info", false).icon).toBeNull();
    });
});

describe("cardListClass (DataTable card mode)", () => {
    it("defaults to the one-column list, 8px apart", () => {
        expect(cardListClass()).toEqual(["gap-2"]);
        expect(cardListClass(1)).toEqual(["gap-2"]);
    });

    it("keeps tiles 16px apart unless told otherwise, and one column on a phone", () => {
        expect(cardListClass(2)).toEqual(["md:grid-cols-2", "gap-4"]);
        expect(cardListClass(3, 2)).toEqual(["md:grid-cols-2 xl:grid-cols-3", "gap-2"]);
        expect(cardListClass(1, 4)).toEqual(["gap-4"]);
        for (const columns of [4, 5, 6] as const) {
            expect(cardListClass(columns)[0]).not.toMatch(/(^|\s)grid-cols-/);
        }
    });
});
