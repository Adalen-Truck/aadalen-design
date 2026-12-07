/** The ids a FormField gives its parts, from the control's own id. */
export function formFieldIds (id: string): { label: string; hint: string; error: string } {
    return { label: `${id}-label`, hint: `${id}-hint`, error: `${id}-error` };
}

/**
 * The control's `aria-describedby`: the hint, then the error, of those that are
 * shown. `undefined` when neither is, so the attribute is left off rather than
 * pointing at nothing.
 */
export function formFieldDescribedBy (id: string, parts: { hint?: string; error?: string }): string | undefined {
    const ids = formFieldIds(id);
    const shown = [parts.hint ? ids.hint : undefined, parts.error ? ids.error : undefined].filter(Boolean);
    return shown.length > 0 ? shown.join(" ") : undefined;
}
