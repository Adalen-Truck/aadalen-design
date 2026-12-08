// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { nextTick } from "vue";

import MoreActions from "../../src/components/MoreActions.vue";
import { mountKit, stubMatchMedia } from "./mount";

describe("MoreActions", () => {
    beforeEach(() => stubMatchMedia());
    afterEach(() => { document.body.innerHTML = ""; });

    it("says whether its menu is open, and which menu it opens", async () => {
        const actions = mountKit(MoreActions, { props: { items: [{ label: "Eksporter", icon: "pi pi-download" }] } });
        const button = actions.find("button[data-more-actions]");
        expect(button.attributes("aria-haspopup")).toBe("menu");
        expect(button.attributes("aria-expanded")).toBe("false");
        await button.trigger("click");
        await nextTick();
        expect(button.attributes("aria-expanded")).toBe("true");
        expect(document.getElementById(button.attributes("aria-controls")!)).not.toBeNull();
    });

    it("renders nothing without items", () => {
        expect(mountKit(MoreActions, { props: { items: [] } }).find("button").exists()).toBe(false);
    });
});
