/**
 * What a click on a clickable DataTable row should leave alone: one that lands on
 * the row's own controls, and one that ends a text selection.
 */
const ROW_CONTROLS = [
    "a[href]", "button", "input", "select", "textarea", "label", "summary",
    "[role='button']", "[role='checkbox']", "[role='link']", "[role='menuitem']", "[role='radio']",
    "[role='switch']", "[contenteditable='true']", "[data-row-control]"
].join(",");

/** True when the click belongs to a control inside the row, or finishes a selection. */
export function isRowControlClick (event: Pick<MouseEvent, "target" | "currentTarget">): boolean {
    const target = event.target instanceof Element ? event.target : null;
    const row = event.currentTarget instanceof Element ? event.currentTarget : null;
    const control = target?.closest(ROW_CONTROLS);
    if (control && row && row !== control && row.contains(control)) return true;
    const selection = typeof window === "undefined" ? null : window.getSelection();
    return Boolean(selection && !selection.isCollapsed && selection.toString().trim() && row && selection.anchorNode && row.contains(selection.anchorNode));
}
