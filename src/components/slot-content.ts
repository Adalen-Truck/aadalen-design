import { Comment, Fragment, Text, isVNode, type Slot } from "vue";

/**
 * Whether a slot renders anything: it is passed, and what it returns is more
 * than comments (a `v-if` that failed), whitespace and empty fragments.
 *
 * Call it from a template (`hasSlotContent($slots.foo)`), not a computed:
 * slots are not reactive, and the render function is what re-runs when the
 * page's own state behind a `v-if` changes. A component vnode counts as
 * content — whether that component renders anything itself cannot be known
 * from here — so a page wrapping its buttons in a component must `v-if` the
 * component, not only its insides.
 */
export function hasSlotContent (slot: Slot | undefined, props: Record<string, unknown> = {}): boolean {
    return slot ? hasContent(slot(props)) : false;
}

function hasContent (value: unknown): boolean {
    if (Array.isArray(value)) return value.some(hasContent);
    if (typeof value === "string" || typeof value === "number") return String(value).trim() !== "";
    if (!isVNode(value)) return false; // null, undefined, booleans
    if (value.type === Comment) return false;
    if (value.type === Text) return typeof value.children === "string" && value.children.trim() !== "";
    if (value.type === Fragment) return hasContent(value.children);
    return true;
}
