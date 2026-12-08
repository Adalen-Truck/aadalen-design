// @vitest-environment happy-dom
/* eslint-disable vue/one-component-per-file -- the record views and routes the specs mount */
import { enableAutoUnmount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { createMemoryHistory, createRouter, RouterView, type Router } from "vue-router";

import DetailPageLayout from "../../src/components/DetailPageLayout.vue";
import ListRecordView from "../../src/components/ListRecordView.vue";
import PageLayout from "../../src/components/PageLayout.vue";
import RecordDrawer from "../../src/components/RecordDrawer.vue";
import { onBeforeRecordLeave } from "../../src/components/record-frame";
import { mountKit, stubMatchMedia } from "./mount";

// A drawer left mounted would keep listening to the document's keys.
enableAutoUnmount(afterEach);

const dialog = (): HTMLElement | null => document.querySelector("[role=dialog]");
const button = (attr: string): HTMLElement => document.querySelector<HTMLElement>(`[${attr}]`)!;
const press = (key: string, init: KeyboardEventInit = {}): KeyboardEvent => {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init });
    (document.activeElement ?? dialog())!.dispatchEvent(event);
    return event;
};
const frame = async (): Promise<void> => {
    await nextTick();
    await vi.advanceTimersToNextFrame();
    await nextTick();
};
const settle = async (): Promise<void> => {
    for (let i = 0; i < 5; i++) {
        await vi.runAllTimersAsync();
        await nextTick();
    }
};

/** A record view as an app writes one: the kit's layout, a guard while it has changes. */
const Record = defineComponent({
    props: { id: { type: String, default: "1" }, dirty: { type: Boolean, default: false }, answer: { type: Boolean, default: false } },
    setup (props) {
        onBeforeRecordLeave(() => !props.dirty || props.answer);
        return () => h(DetailPageLayout, { title: `Avvik ${props.id}`, crumbs: [{ label: "Avvik", to: "/" }, { label: props.id }] }, {
            subtitle: () => h("span", "AVV-0038"),
            actions: () => h("button", { "type": "button", "data-action": "" }, "Lukk avvik"),
            default: () => h("p", { "data-main": "" }, "Hva skjedde"),
            aside: () => h("p", { "data-aside": "" }, "Registrert av Kari")
        });
    }
});

describe("RecordDrawer", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        stubMatchMedia();
    });
    afterEach(() => {
        vi.useRealTimers();
        document.body.innerHTML = "";
        document.documentElement.style.overflow = "";
    });

    it("is a modal dialog named by the record's own title, and takes focus", async () => {
        mountKit(RecordDrawer, { props: { open: true }, slots: { default: () => h(Record) } });
        await frame();
        const panel = dialog()!;
        expect(panel.getAttribute("aria-modal")).toBe("true");
        const name = document.getElementById(panel.getAttribute("aria-labelledby")!);
        expect(name?.tagName).toBe("H1");
        expect(name?.textContent).toContain("Avvik 1");
        expect(document.activeElement).toBe(panel);
        expect(document.documentElement.style.overflow).toBe("hidden");
    });

    it("is named by its own title when the view inside has no layout", async () => {
        mountKit(RecordDrawer, { props: { open: true, title: "Linde H25" }, slots: { default: () => h("p", "…") } });
        await frame();
        expect(document.getElementById(dialog()!.getAttribute("aria-labelledby")!)?.textContent).toContain("Linde H25");
    });

    it("closes on Esc, and leaves Esc to a control inside that used it", async () => {
        const drawer = mountKit(RecordDrawer, { props: { open: true, title: "Avvik" } });
        await frame();
        const used = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
        used.preventDefault();
        dialog()!.dispatchEvent(used);
        expect(drawer.emitted("update:open")).toBeUndefined();
        press("Escape");
        await settle();
        expect(drawer.emitted("update:open")).toEqual([[false]]);
    });

    it("still closes on Esc, and takes Tab back, when the focused control went away", async () => {
        const drawer = mountKit(RecordDrawer, { props: { open: true, title: "Avvik" }, slots: { default: () => h("button", { "data-gone": "" }, "Rediger") } });
        await frame();
        button("data-gone").focus();
        button("data-gone").remove();
        (document.activeElement as HTMLElement | null)?.blur();
        expect(document.activeElement).toBe(document.body);
        document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true }));
        expect(document.activeElement).toBe(button("data-record-drawer-previous"));
        (document.activeElement as HTMLElement).blur();
        document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        await settle();
        expect(drawer.emitted("update:open")).toEqual([[false]]);
    });

    it("leaves a key in another layer over it to that layer", async () => {
        const drawer = mountKit(RecordDrawer, { props: { open: true, title: "Avvik" } });
        await frame();
        const confirm = document.createElement("button");
        document.body.append(confirm);
        confirm.focus();
        confirm.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        await settle();
        expect(drawer.emitted("update:open")).toBeUndefined();
    });

    it("gives focus back to what had it, or to the row it is told", async () => {
        const opener = document.createElement("button");
        document.body.append(opener);
        opener.focus();
        const drawer = mountKit(RecordDrawer, { props: { open: false, title: "Avvik" } });
        await drawer.setProps({ open: true });
        await frame();
        expect(document.activeElement).toBe(dialog());
        await drawer.setProps({ open: false });
        await settle();
        expect(dialog()).toBeNull();
        expect(document.activeElement).toBe(opener);
        expect(drawer.emitted("closed")).toHaveLength(1);

        const row = document.createElement("a");
        row.href = "/avvik/3";
        document.body.append(row);
        await drawer.setProps({ open: true, returnFocus: () => row });
        await frame();
        await drawer.setProps({ open: false });
        await settle();
        expect(document.activeElement).toBe(row);
    });

    it("keeps Tab inside the panel", async () => {
        mountKit(RecordDrawer, { props: { open: true, title: "Avvik", hasNext: true }, slots: { default: () => h("button", { "data-last": "" }, "Lagre") } });
        await frame();
        button("data-last").focus();
        const forward = press("Tab");
        expect(forward.defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(button("data-record-drawer-previous"));
        const backward = press("Tab", { shiftKey: true });
        expect(backward.defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(button("data-last"));
    });

    it("steps to the previous and next record, and not past the ends", async () => {
        const drawer = mountKit(RecordDrawer, { props: { open: true, title: "Avvik", hasPrevious: false, hasNext: true, position: { index: 1, total: 3 } } });
        await frame();
        expect(button("data-record-drawer-position").textContent).toBe("1 of 3");
        const previous = button("data-record-drawer-previous");
        expect(previous.getAttribute("aria-disabled")).toBe("true");
        previous.click();
        button("data-record-drawer-next").click();
        await settle();
        expect(drawer.emitted("previous")).toBeUndefined();
        expect(drawer.emitted("next")).toHaveLength(1);
    });

    it("announces the record it stepped to", async () => {
        const drawer = mountKit(RecordDrawer, { props: { open: true, title: "Avvik 1", hasNext: true, position: { index: 1, total: 2 }, recordKey: 1 } });
        await frame();
        button("data-record-drawer-next").click();
        await settle();
        await drawer.setProps({ title: "Avvik 2", recordKey: 2, position: { index: 2, total: 2 } });
        await nextTick();
        expect(button("data-record-drawer-announce").textContent).toContain("Avvik 2, 2 of 2");
    });

    it("asks a record with unsaved changes before it closes or steps", async () => {
        const answer = ref(false);
        const drawer = mountKit(RecordDrawer, {
            props: { open: true, hasNext: true },
            slots: { default: () => h(Record, { dirty: true, answer: answer.value }) }
        });
        await frame();
        button("data-record-drawer-close").click();
        button("data-record-drawer-next").click();
        press("Escape");
        await settle();
        expect(drawer.emitted("update:open")).toBeUndefined();
        expect(drawer.emitted("next")).toBeUndefined();
        answer.value = true;
        await nextTick();
        button("data-record-drawer-close").click();
        await settle();
        expect(drawer.emitted("update:open")).toEqual([[false]]);
    });

    it("shows «Open as page» only with somewhere to go", async () => {
        const router = createRouter({ history: createMemoryHistory(), routes: [{ path: "/:p(.*)*", component: { render: () => null } }] });
        mountKit(RecordDrawer, { props: { open: true, title: "Avvik", pageTo: "/avvik/3?page=1" }, global: { plugins: [router] } });
        await frame();
        expect(button("data-record-drawer-page").getAttribute("href")).toBe("/avvik/3?page=1");
    });
});

describe("The record's layouts in a drawer", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        stubMatchMedia();
        const crumbs = document.createElement("div");
        crumbs.id = "topbar-crumbs";
        document.body.append(crumbs);
    });
    afterEach(() => {
        vi.useRealTimers();
        document.body.innerHTML = "";
    });

    it("DetailPageLayout renders one column, the side column under the main one, and no breadcrumbs", async () => {
        mountKit(RecordDrawer, { props: { open: true }, slots: { default: () => h(Record) } });
        await frame();
        const page = dialog()!.querySelector("[data-record-frame=drawer]")!;
        expect(page.querySelector("[data-detail-grid]")).toBeNull();
        const main = page.querySelector("[data-main]")!;
        const aside = page.querySelector("[data-aside]")!;
        expect(main.compareDocumentPosition(aside) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(page.querySelector("[data-page-actions] [data-action]")).not.toBeNull();
        expect(document.getElementById("topbar-crumbs")!.children).toHaveLength(0);
    });

    it("PageLayout renders the title block and actions, with no back chip and no breadcrumbs", async () => {
        mountKit(RecordDrawer, {
            props: { open: true },
            slots: {
                default: () => h(PageLayout, { title: "Glatt gulv", backLabel: "Avvik", crumbs: [{ label: "Avvik", to: "/" }, { label: "AVV-1" }] }, {
                    actions: () => h("button", { type: "button" }, "Rediger"),
                    default: () => h("p", "…")
                })
            }
        });
        await frame();
        const panel = dialog()!;
        expect(document.getElementById(panel.getAttribute("aria-labelledby")!)?.textContent).toContain("Glatt gulv");
        expect(panel.querySelector(".nav-chip")).toBeNull();
        expect(panel.querySelector("[data-page-actions]")?.textContent).toContain("Rediger");
        expect(document.getElementById("topbar-crumbs")!.children).toHaveLength(0);
    });
});

describe("ListRecordView", () => {
    let router: Router;
    const order = ["1", "2", "3"];
    const List = defineComponent({
        setup: () => () => h(ListRecordView, { listRoute: "avvik", order }, {
            default: () => h("ul", order.map(id => h("li", h("a", { "href": `/avvik/${id}`, "data-row-open": "" }, `Avvik ${id}`))))
        })
    });
    const Detail = defineComponent({
        props: { id: { type: String, required: true } },
        setup: props => () => h(Record, { id: props.id, dirty: dirty.value })
    });
    const dirty = ref(false);

    async function open (path: string) {
        router = createRouter({
            history: createMemoryHistory(),
            routes: [
                { path: "/avvik", name: "avvik", component: List, children: [{ path: ":id", name: "avvik-detalj", component: Detail, props: true }] },
                { path: "/tiltak", name: "tiltak", component: { render: () => h("p", "Tiltak") } }
            ]
        });
        await router.push(path);
        const wrapper = mountKit(defineComponent({ render: () => h("main", [h(RouterView)]) }), { global: { plugins: [router] } });
        await settle();
        return wrapper;
    }

    beforeEach(() => {
        vi.useFakeTimers();
        stubMatchMedia();
        dirty.value = false;
    });
    afterEach(() => {
        vi.useRealTimers();
        document.body.innerHTML = "";
        document.documentElement.style.overflow = "";
    });

    it("opens the record in the drawer over its list from the address alone", async () => {
        await open("/avvik/2");
        expect(document.querySelector("[data-record-list] a")).not.toBeNull();
        expect(dialog()?.textContent).toContain("Avvik 2");
        expect(button("data-record-drawer-position").textContent).toBe("2 of 3");
        expect(button("data-record-drawer-page").getAttribute("href")).toBe("/avvik/2?page=1");
    });

    it("steps by replacing the address, and closes to the list with focus on the row", async () => {
        await open("/avvik/2");
        button("data-record-drawer-next").click();
        await settle();
        expect(router.currentRoute.value.fullPath).toBe("/avvik/3");
        expect(dialog()?.textContent).toContain("Avvik 3");
        press("Escape");
        await settle();
        expect(router.currentRoute.value.fullPath).toBe("/avvik");
        expect(dialog()).toBeNull();
        expect((document.activeElement as HTMLAnchorElement | null)?.getAttribute("href")).toBe("/avvik/3");
    });

    it("keeps a record with unsaved changes open, whichever way it is left", async () => {
        dirty.value = true;
        await open("/avvik/1");
        await router.push("/avvik/2");
        await settle();
        expect(router.currentRoute.value.fullPath).toBe("/avvik/1");
        await router.push("/tiltak");
        await settle();
        expect(router.currentRoute.value.fullPath).toBe("/avvik/1");
        button("data-record-drawer-close").click();
        await settle();
        expect(router.currentRoute.value.fullPath).toBe("/avvik/1");
        dirty.value = false;
        await nextTick();
        await router.push("/avvik/2");
        await settle();
        expect(router.currentRoute.value.fullPath).toBe("/avvik/2");
    });

    it("shows the record as a page, in place of the list, on a phone and when asked", async () => {
        stubMatchMedia(["(max-width: 760px)"]);
        await open("/avvik/2");
        expect(dialog()).toBeNull();
        expect(document.querySelector("[data-record-list]")).toBeNull();
        expect(document.querySelector("main")?.textContent).toContain("Avvik 2");

        stubMatchMedia();
        await open("/avvik/2?page=1");
        expect(dialog()).toBeNull();
        expect(document.querySelector("[data-detail-page]")).not.toBeNull();
    });
});
