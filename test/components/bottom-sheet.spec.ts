// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import BottomSheet from "../../src/components/BottomSheet.vue";
import { mountKit, stubMatchMedia } from "./mount";

const dialog = (): HTMLElement | null => document.querySelector("[role=dialog]");
const frame = async (): Promise<void> => {
    await nextTick();
    await vi.advanceTimersToNextFrame();
};

describe("BottomSheet", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        stubMatchMedia();
    });
    afterEach(() => {
        vi.useRealTimers();
        document.body.innerHTML = "";
    });

    it("is named by its title, the prop's or the #title slot's", async () => {
        mountKit(BottomSheet, { props: { modelValue: true }, slots: { title: () => h("h2", "Velg lokasjon") } });
        await frame();
        const labelledBy = dialog()?.getAttribute("aria-labelledby");
        expect(labelledBy).toBeTruthy();
        expect(document.getElementById(labelledBy!)?.textContent).toContain("Velg lokasjon");
    });

    it("stays open when reopened during its exit", async () => {
        const sheet = mountKit(BottomSheet, { props: { modelValue: true, title: "Filtre" } });
        await frame();
        await sheet.setProps({ modelValue: false });
        vi.advanceTimersByTime(200);
        await sheet.setProps({ modelValue: true });
        vi.advanceTimersByTime(1000);
        await nextTick();
        expect(dialog()).not.toBeNull();
        expect(sheet.emitted("close")).toBeUndefined();
    });

    it("closes, unmounts and says so once its exit is over", async () => {
        const sheet = mountKit(BottomSheet, { props: { modelValue: true, title: "Filtre" } });
        await frame();
        await sheet.setProps({ modelValue: false });
        vi.advanceTimersByTime(400);
        await nextTick();
        expect(dialog()).toBeNull();
        expect(sheet.emitted("close")).toHaveLength(1);
    });

    it("fades instead of sliding when the reader asks for reduced motion", async () => {
        stubMatchMedia(["(prefers-reduced-motion: reduce)"]);
        mountKit(BottomSheet, { props: { modelValue: true, title: "Filtre" } });
        await frame();
        const style = dialog()!.getAttribute("style") ?? "";
        expect(style).toContain("opacity");
        expect(style).not.toContain("101%");
        expect(style).not.toContain("var(--ease-drawer)");
    });
});
