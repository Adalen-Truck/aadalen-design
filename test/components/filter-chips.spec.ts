// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import FilterChips from "../../src/components/FilterChips.vue";
import { mountKit, stubMatchMedia } from "./mount";

const OPTIONS = [
    { label: "Alle", value: "all" },
    { label: "Planlagt", value: "planned", count: 3 },
    { label: "Fullført", value: "done", count: 2 }
];

describe("FilterChips is a radio group", () => {
    beforeEach(() => stubMatchMedia());
    afterEach(() => { document.body.innerHTML = ""; });

    const mountChips = (modelValue = "planned") => mountKit(FilterChips, {
        props: { modelValue, "options": OPTIONS, "ariaLabel": "Status", "onUpdate:modelValue": () => {} }
    });

    it("names one group of radios, the chosen one checked", () => {
        const chips = mountChips();
        expect(chips.attributes("role")).toBe("radiogroup");
        expect(chips.attributes("aria-label")).toBe("Status");
        const radios = chips.findAll("[role=radio]");
        expect(radios.map(radio => radio.attributes("aria-checked"))).toEqual(["false", "true", "false"]);
        expect(chips.find("[aria-pressed]").exists()).toBe(false);
    });

    it("has one Tab stop, on the chosen chip", () => {
        const chips = mountChips();
        expect(chips.findAll("[role=radio]").map(radio => radio.attributes("tabindex"))).toEqual(["-1", "0", "-1"]);
    });

    it("moves and picks with the arrow keys, wrapping at the ends; Home and End jump", async () => {
        const chips = mountChips("done");
        const radios = chips.findAll("[role=radio]");
        await radios[2]!.trigger("keydown", { key: "ArrowRight" });
        await radios[2]!.trigger("keydown", { key: "ArrowLeft" });
        await radios[2]!.trigger("keydown", { key: "Home" });
        await radios[0]!.trigger("keydown", { key: "End" });
        expect(chips.emitted("update:modelValue")).toEqual([["all"], ["planned"], ["all"], ["done"]]);
    });
});
