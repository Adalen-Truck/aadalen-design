// @vitest-environment happy-dom
/* eslint-disable vue/one-component-per-file -- three tiny components stand in for an app's routes */
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h, KeepAlive, nextTick, shallowRef } from "vue";

import MobilePrimaryAction from "../../src/components/MobilePrimaryAction.vue";
import { mountKit, stubMatchMedia } from "./mount";

const button = () => document.body.querySelector("[data-mobile-primary-action]");

// 0.18.0: a list page kept alive by the app's <KeepAlive> is deactivated, not
// unmounted, when a detail page opens over it; its teleported button stayed on
// the detail page («Nytt oppdrag» on a job).
describe("MobilePrimaryAction in a page kept alive", () => {
    afterEach(() => { document.body.innerHTML = ""; });

    it("leaves with its page, and comes back with it", async () => {
        stubMatchMedia(["(max-width: 760px)"]);
        const showList = shallowRef(true);
        const List = defineComponent({ name: "List", setup: () => () => h(MobilePrimaryAction, { label: "Nytt oppdrag" }) });
        const Detail = defineComponent({ name: "Detail", setup: () => () => h("p", "Oppdrag #1002") });
        const Shell = defineComponent({
            setup: () => () => h(KeepAlive, { include: ["List"] }, [showList.value ? h(List) : h(Detail)])
        });
        mountKit(Shell, { attachTo: document.body });
        await nextTick();
        expect(button(), "on the list").not.toBeNull();

        showList.value = false;
        await nextTick();
        expect(button(), "on the detail page").toBeNull();

        showList.value = true;
        await nextTick();
        expect(button(), "back on the list").not.toBeNull();
    });
});
