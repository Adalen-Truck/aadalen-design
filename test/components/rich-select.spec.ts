// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick, type VNode } from "vue";

import RichSelect from "../../src/components/RichSelect.vue";
import type { RichSelectOption } from "../../src/types/rich-select";
import { mountKit, stubMatchMedia } from "./mount";

const BEDRIFTER: RichSelectOption[] = [
    { value: "a", label: "A. Ådalen AB", description: "Org: 9 · 0 ansatte", initials: "A." },
    { value: "t", label: "Ådalen Truck AS", description: "Org: 988509795 · 19 ansatte", image: "/truck.png" },
    { value: "u", label: "Ådalen Utleie AS", description: "Org: 930457361 · 10 ansatte", disabled: true },
    { value: "l", label: "Lisø Eiendom AS", description: "Org: 000000000 · 0 ansatte", initials: "Lø" }
];

type Props = { modelValue?: string | null; options?: RichSelectOption[] };

function mountSelect (props: Props = {}, slots: Record<string, unknown> = {}) {
    const all: Record<string, unknown> = {
        header: (): string => "Dine bedrifter",
        footer: (): VNode => h("a", { class: "rich-select-action", href: "/bedrifter" }, "Administrer alle bedrifter"),
        ...slots
    };
    // A slot given as undefined is left out.
    const given = Object.fromEntries(Object.entries(all).filter(([, slot]) => slot !== undefined));
    return mountKit(RichSelect, {
        props: { modelValue: "t", options: BEDRIFTER, label: "Bedrift", ...props },
        slots: given as never
    });
}

const trigger = (): HTMLButtonElement => document.querySelector("button[data-rich-select]")!;
const listbox = (): HTMLElement | null => document.querySelector("[role=listbox]");
const options = (): HTMLElement[] => [...document.querySelectorAll<HTMLElement>("[role=option]")];
const activeOption = (): HTMLElement | null => {
    const id = listbox()?.getAttribute("aria-activedescendant");
    return id ? document.getElementById(id) : null;
};
const key = async (target: Element, name: string, init: KeyboardEventInit = {}): Promise<KeyboardEvent> => {
    const event = new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true, ...init });
    target.dispatchEvent(event);
    await nextTick();
    await nextTick();
    return event;
};
const open = async (): Promise<void> => {
    trigger().click();
    await nextTick();
    await nextTick();
};

describe("RichSelect", () => {
    beforeEach(() => stubMatchMedia());
    afterEach(() => {
        vi.useRealTimers();
        document.body.innerHTML = "";
    });

    describe("the trigger", () => {
        it("is a button that says it opens a listbox, named by the label and the choice", () => {
            mountSelect();
            const button = trigger();
            expect(button.getAttribute("aria-haspopup")).toBe("listbox");
            expect(button.getAttribute("aria-expanded")).toBe("false");
            const name = button.getAttribute("aria-labelledby")!.split(" ").map(id => document.getElementById(id)?.textContent?.trim());
            expect(name).toEqual(["Bedrift", "Ådalen Truck AS"]);
            // What the button shows is part of its name (WCAG 2.5.3, label in name).
            expect(button.textContent?.trim()).toBe("Ådalen Truck AS");
            expect(button.querySelector("img")?.getAttribute("src")).toBe("/truck.png");
        });

        it("keeps an option's initials out of its text, so the name holds all it shows", () => {
            mountSelect({ modelValue: "l" });
            expect(trigger().textContent?.trim()).toBe("Lisø Eiendom AS");
            expect(trigger().querySelector("[data-initials]")?.getAttribute("data-initials")).toBe("Lø");
        });

        it("shows the placeholder while nothing is chosen", () => {
            mountSelect({ modelValue: null });
            expect(trigger().textContent).toContain("Bedrift");
        });

        it("takes the attributes the page gives it", () => {
            mountKit(RichSelect, { props: { modelValue: null, options: BEDRIFTER, label: "Bedrift" }, attrs: { class: "max-w-64" } });
            expect(trigger().classList).toContain("max-w-64");
        });
    });

    describe("opening", () => {
        it("on a click: the list under a header, focus on it, on the chosen option", async () => {
            mountSelect();
            await open();
            expect(trigger().getAttribute("aria-expanded")).toBe("true");
            expect(trigger().getAttribute("aria-controls")).toBe(listbox()!.id);
            expect(document.activeElement).toBe(listbox());
            const labelledBy = listbox()!.getAttribute("aria-labelledby")!;
            expect(document.getElementById(labelledBy)?.textContent).toContain("Dine bedrifter");
            expect(activeOption()?.textContent).toContain("Ådalen Truck AS");
            expect(options().map(option => option.getAttribute("aria-selected"))).toEqual(["false", "true", "false", "false"]);
            expect(options()[2]!.getAttribute("aria-disabled")).toBe("true");
        });

        it("on ArrowDown or ArrowUp from the trigger", async () => {
            mountSelect({ modelValue: null });
            await key(trigger(), "ArrowUp");
            expect(listbox()).not.toBeNull();
            expect(activeOption()?.textContent).toContain("Lisø Eiendom AS");
        });

        it("names the list by the label when it has no header", async () => {
            mountSelect({}, { header: undefined });
            await open();
            expect(document.getElementById(listbox()!.getAttribute("aria-labelledby")!)?.textContent).toBe("Bedrift");
        });
    });

    describe("the keyboard", () => {
        it("moves with the arrows, past disabled options, and stops at the ends", async () => {
            mountSelect();
            await open();
            await key(listbox()!, "ArrowDown");
            expect(activeOption()?.textContent).toContain("Lisø Eiendom AS");
            await key(listbox()!, "ArrowDown");
            expect(activeOption()?.textContent).toContain("Lisø Eiendom AS");
            await key(listbox()!, "ArrowUp");
            expect(activeOption()?.textContent).toContain("Ådalen Truck AS");
            expect(activeOption()?.hasAttribute("data-keyboard")).toBe(true);
        });

        it("jumps with Home and End", async () => {
            mountSelect();
            await open();
            await key(listbox()!, "End");
            expect(activeOption()?.textContent).toContain("Lisø Eiendom AS");
            await key(listbox()!, "Home");
            expect(activeOption()?.textContent).toContain("A. Ådalen AB");
        });

        it("finds an option by the first letters of its title", async () => {
            vi.useFakeTimers();
            mountSelect();
            await open();
            await key(listbox()!, "l");
            expect(activeOption()?.textContent).toContain("Lisø Eiendom AS");
            vi.advanceTimersByTime(600);
            await key(listbox()!, "å");
            await key(listbox()!, "d");
            expect(activeOption()?.textContent).toContain("Ådalen Truck AS");
        });

        it("chooses with Enter, closes and gives focus back to the trigger", async () => {
            const select = mountSelect();
            await open();
            await key(listbox()!, "Home");
            await key(listbox()!, "Enter");
            expect(select.emitted("update:modelValue")).toEqual([["a"]]);
            expect(listbox()).toBeNull();
            expect(document.activeElement).toBe(trigger());
        });

        it("chooses with Space", async () => {
            const select = mountSelect();
            await open();
            await key(listbox()!, "End");
            await key(listbox()!, " ");
            expect(select.emitted("update:modelValue")).toEqual([["l"]]);
        });

        it("closes on Esc, choosing nothing, with focus back on the trigger", async () => {
            const select = mountSelect();
            await open();
            await key(listbox()!, "ArrowDown");
            await key(listbox()!, "Escape");
            expect(listbox()).toBeNull();
            expect(select.emitted("update:modelValue")).toBeUndefined();
            expect(document.activeElement).toBe(trigger());
            expect(trigger().getAttribute("aria-expanded")).toBe("false");
        });

        it("leaves Tab to reach the footer's action, and closes past it", async () => {
            mountSelect();
            await open();
            const action = document.querySelector<HTMLAnchorElement>(".rich-select-action")!;
            expect(listbox()!.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
            expect(action.tabIndex).not.toBe(-1);

            const fromList = await key(listbox()!, "Tab");
            expect(fromList.defaultPrevented).toBe(false);
            expect(listbox()).not.toBeNull();

            action.focus();
            await key(action, "Tab");
            expect(listbox()).toBeNull();
            expect(document.activeElement).toBe(trigger());
        });

        it("goes back to the trigger on Shift+Tab from the list", async () => {
            mountSelect();
            await open();
            const event = await key(listbox()!, "Tab", { shiftKey: true });
            expect(event.defaultPrevented).toBe(true);
            expect(listbox()).toBeNull();
            expect(document.activeElement).toBe(trigger());
        });
    });

    describe("the pointer", () => {
        it("chooses an option with a click; a disabled one does nothing", async () => {
            const select = mountSelect();
            await open();
            options()[2]!.click();
            await nextTick();
            expect(listbox()).not.toBeNull();
            options()[3]!.click();
            await nextTick();
            expect(select.emitted("update:modelValue")).toEqual([["l"]]);
            expect(listbox()).toBeNull();
        });

        it("choosing the option already chosen closes without a change", async () => {
            const select = mountSelect();
            await open();
            options()[1]!.click();
            await nextTick();
            expect(select.emitted("update:modelValue")).toBeUndefined();
            expect(listbox()).toBeNull();
        });

        it("closes on a press outside", async () => {
            mountSelect();
            await open();
            const outside = document.createElement("div");
            document.body.append(outside);
            outside.dispatchEvent(new Event("pointerdown", { bubbles: true }));
            await nextTick();
            expect(listbox()).toBeNull();
        });

        it("closes when the footer's action is clicked", async () => {
            mountSelect();
            await open();
            document.querySelector<HTMLAnchorElement>(".rich-select-action")!.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
            await nextTick();
            expect(listbox()).toBeNull();
        });
    });

    describe("slots", () => {
        it("draws each option through #option, told whether it is chosen and active", async () => {
            mountSelect({}, {
                option: ({ option, selected, active }: { option: RichSelectOption; selected: boolean; active: boolean }) =>
                    h("span", { class: "eget" }, `${option.label}|${selected}|${active}`)
            });
            await open();
            expect([...document.querySelectorAll(".eget")].map(node => node.textContent)).toEqual([
                "A. Ådalen AB|false|false",
                "Ådalen Truck AS|true|true",
                "Ådalen Utleie AS|false|false",
                "Lisø Eiendom AS|false|false"
            ]);
        });

        it("draws the default row: the mark, the title, the second line and the tick on the chosen one", async () => {
            mountSelect();
            await open();
            const [first, chosen] = options();
            expect(first!.textContent).toContain("Org: 9 · 0 ansatte");
            expect(first!.querySelector("[aria-hidden=true]")?.getAttribute("data-initials")).toBe("A.");
            expect(chosen!.querySelector("img")?.getAttribute("src")).toBe("/truck.png");
            expect(chosen!.querySelector(".pi-check")?.classList).not.toContain("invisible");
            // Named by the title alone, described by the second line.
            expect(document.getElementById(chosen!.getAttribute("aria-labelledby")!)?.textContent).toBe("Ådalen Truck AS");
            expect(document.getElementById(chosen!.getAttribute("aria-describedby")!)?.textContent).toBe("Org: 988509795 · 19 ansatte");
            expect(first!.querySelector(".pi-check")?.classList).toContain("invisible");
        });
    });

    describe("on a phone", () => {
        beforeEach(() => {
            vi.useFakeTimers();
            stubMatchMedia(["(max-width: 760px)"]);
        });

        const sheet = (): HTMLElement | null => document.querySelector("[role=dialog]");
        const openSheet = async (): Promise<void> => {
            trigger().click();
            await nextTick();
            await vi.advanceTimersToNextFrame();
            await nextTick();
        };

        it("opens a sheet titled by the header, with the same rows and footer", async () => {
            mountSelect();
            expect(trigger().getAttribute("aria-haspopup")).toBe("dialog");
            await openSheet();
            expect(listbox()).toBeNull();
            const title = document.getElementById(sheet()!.getAttribute("aria-labelledby")!);
            expect(title?.textContent).toContain("Dine bedrifter");
            const rows = [...sheet()!.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")];
            expect(rows.map(row => row.getAttribute("aria-pressed"))).toEqual(["false", "true", "false", "false"]);
            expect(document.getElementById(rows[1]!.getAttribute("aria-labelledby")!)?.textContent).toBe("Ådalen Truck AS");
            expect(document.getElementById(rows[1]!.getAttribute("aria-describedby")!)?.textContent).toBe("Org: 988509795 · 19 ansatte");
            expect(rows[2]!.disabled).toBe(true);
            expect(sheet()!.textContent).toContain("Administrer alle bedrifter");
        });

        it("chooses with a tap and closes, with focus back on the trigger", async () => {
            const select = mountSelect();
            trigger().focus();
            await openSheet();
            sheet()!.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")[3]!.click();
            await nextTick();
            expect(select.emitted("update:modelValue")).toEqual([["l"]]);
            vi.advanceTimersByTime(400);
            await nextTick();
            expect(sheet()).toBeNull();
            expect(document.activeElement).toBe(trigger());
        });

        it("is titled by the label without a header", async () => {
            mountSelect({}, { header: undefined });
            await openSheet();
            expect(document.getElementById(sheet()!.getAttribute("aria-labelledby")!)?.textContent).toContain("Bedrift");
        });
    });
});
