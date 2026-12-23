// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { h } from "vue";

import DetailEmpty from "../../src/components/detail/DetailEmpty.vue";
import DetailFact from "../../src/components/detail/DetailFact.vue";
import DetailFacts from "../../src/components/detail/DetailFacts.vue";
import DetailSection from "../../src/components/detail/DetailSection.vue";
import { mountKit } from "./mount";

// 0.18.0, from the portal's critique (2026-12-23): sections kept their
// headings but said "empty" as a lone grey line in a gap.
describe("an empty section", () => {
    it("says what is missing, what goes there, and offers the way to add it", () => {
        const wrapper = mountKit(DetailEmpty, {
            props: { icon: "pi pi-list", text: "Ingen linjer ennå", hint: "Deler og arbeid." },
            slots: { action: () => h("button", { type: "button" }, "Legg til linje") }
        });
        expect(wrapper.text()).toContain("Ingen linjer ennå");
        expect(wrapper.text()).toContain("Deler og arbeid.");
        expect(wrapper.find("button").text()).toBe("Legg til linje");
        expect(wrapper.find(".pi-list").exists()).toBe(true);
    });

    it("has a neutral mark without an icon, and no action box without an action", () => {
        const wrapper = mountKit(DetailEmpty, { props: { text: "Ingen merknad" } });
        expect(wrapper.find(".pi-minus").exists()).toBe(true);
        expect(wrapper.find("button").exists()).toBe(false);
    });

    it("shows no «0» beside the title, but any other count", () => {
        const empty = mountKit(DetailSection, { props: { title: "Linjer", count: 0 } });
        expect(empty.find("h2").text()).toBe("Linjer");
        const two = mountKit(DetailSection, { props: { title: "Linjer", count: 2 } });
        expect(two.find("h2").text()).toContain("2");
    });
});

describe("rows facts", () => {
    it("are a container the fact rows ask, so only a wide list sets the value beside its label", () => {
        const wrapper = mountKit(DetailFacts, {
            props: { layout: "rows" },
            slots: { default: () => h(DetailFact, { label: "Serienummer", value: "QA-TOY-001" }) }
        });
        expect(wrapper.find("dl").classes()).toContain("@container/facts");
        const row = wrapper.find("dl > div");
        expect(row.classes()).toContain("@xl/facts:grid");
        // Narrow, as before: label left, value right, between hairlines.
        expect(row.classes()).toContain("justify-between");
        expect(wrapper.find("dd").classes()).toContain("text-right");
        expect(wrapper.find("dd").classes()).toContain("@xl/facts:text-left");
    });
});
