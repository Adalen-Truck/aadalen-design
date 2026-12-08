// @vitest-environment happy-dom
import { flushPromises } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import ConfirmHost from "../../src/confirm/ConfirmHost.vue";
import { clearConfirms, confirmAction, pendingConfirms } from "../../src/confirm/confirm";
import { mountKit, stubMatchMedia } from "./mount";

let unmount: (() => void) | undefined;
function host (props: Record<string, unknown> = {}) {
    const wrapper = mountKit(ConfirmHost, { props, global: { stubs: { transition: false } } });
    unmount = () => wrapper.unmount();
    return wrapper;
}

const dialog = () => document.querySelector<HTMLElement>(".aadalen-confirm-dialog");
const button = (label: string) => [...document.querySelectorAll<HTMLButtonElement>(".aadalen-confirm-dialog button")].find(b => b.textContent?.trim() === label);

/** Lets the dialog finish closing, as its leave transition would. */
async function settle () {
    await flushPromises();
    await new Promise(resolve => setTimeout(resolve, 400));
    await flushPromises();
}

describe("ConfirmHost and confirmAction()", () => {
    beforeEach(() => stubMatchMedia());
    afterEach(() => {
        clearConfirms();
        unmount?.();
        unmount = undefined;
    });

    it("asks, and answers true when the action is pressed", async () => {
        host();
        const answer = confirmAction({ header: "Slett serviceordre 40213?", message: "Det kan ikke angres.", confirmLabel: "Slett", danger: true });
        await flushPromises();
        expect(dialog()?.textContent).toContain("Slett serviceordre 40213?");
        expect(dialog()?.textContent).toContain("Det kan ikke angres.");
        button("Slett")!.click();
        await expect(answer).resolves.toBe(true);
    });

    it("answers false when cancelled", async () => {
        host();
        const answer = confirmAction({ header: "Send tilbudet?", confirmLabel: "Send tilbud" });
        await flushPromises();
        button("Cancel")!.click();
        await expect(answer).resolves.toBe(false);
    });

    it("runs the action, and keeps the dialog open with the error when it fails", async () => {
        host({ describeError: () => "Kunne ikke slette ordren." });
        let attempts = 0;
        const answer = confirmAction({
            header: "Slett?",
            confirmLabel: "Slett",
            action: () => {
                attempts += 1;
                return attempts === 1 ? Promise.reject(new Error("500")) : Promise.resolve();
            }
        });
        await flushPromises();
        button("Slett")!.click();
        await flushPromises();
        expect(dialog()?.textContent).toContain("Kunne ikke slette ordren.");
        button("Slett")!.click();
        await expect(answer).resolves.toBe(true);
        expect(attempts).toBe(2);
    });

    it("shows one question at a time, in order", async () => {
        host();
        const first = confirmAction({ header: "Første?", confirmLabel: "Ja, første" });
        const second = confirmAction({ header: "Andre?", confirmLabel: "Ja, andre" });
        await flushPromises();
        expect(dialog()?.textContent).toContain("Første?");
        button("Ja, første")!.click();
        await expect(first).resolves.toBe(true);
        await settle();
        expect(dialog()?.textContent).toContain("Andre?");
        button("Ja, andre")!.click();
        await expect(second).resolves.toBe(true);
        await settle();
        expect(pendingConfirms).toHaveLength(0);
    });
});
