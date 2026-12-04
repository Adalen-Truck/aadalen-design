import { computed, ref, type Ref } from "vue";

/**
 * Pure expand/collapse logic for a compact (icon → input) search control.
 * Extracted so the decision rules are unit-testable without a DOM.
 *
 * Rules:
 *  - The search starts collapsed (icon only).
 *  - Tapping the icon expands it to a full-width input.
 *  - It auto-collapses on blur ONLY when the query is empty — a non-empty
 *    query stays expanded so the active filter remains visible.
 */
export function useCompactSearch (query: Ref<string>, options?: { initialExpanded?: boolean }) {
    const expanded = ref(options?.initialExpanded ?? false);

    const hasQuery = computed(() => query.value.trim().length > 0);

    function expand () {
        expanded.value = true;
    }

    function collapse () {
        expanded.value = false;
    }

    /** Call on blur — collapses only when there is no active query. */
    function handleBlur () {
        if (!hasQuery.value) {
            expanded.value = false;
        }
    }

    function clear () {
        query.value = "";
        expanded.value = false;
    }

    return { expanded, hasQuery, expand, collapse, handleBlur, clear };
}
