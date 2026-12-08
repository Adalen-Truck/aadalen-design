import { mount, type ComponentMountingOptions } from "@vue/test-utils";
import OpenVue from "openvue/config";
import type { Component } from "vue";

import LisaPreset, { lisaThemeOptions } from "../../src/preset";

/**
 * Mounts a kit component as an app does: OpenVue with the preset, attached to
 * the document so focus and teleports behave.
 */
export function mountKit<C extends Component> (component: C, options: ComponentMountingOptions<C> = {}) {
    return mount(component, {
        attachTo: document.body,
        ...options,
        global: {
            plugins: [[OpenVue, { theme: { preset: LisaPreset, options: lisaThemeOptions } }]],
            ...options.global
        }
    } as ComponentMountingOptions<C>);
}

/** A `matchMedia` that answers `matches` for the given queries. */
export function stubMatchMedia (matching: string[] = []): void {
    window.matchMedia = ((query: string) => ({
        matches: matching.includes(query),
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false
    })) as typeof window.matchMedia;
}
