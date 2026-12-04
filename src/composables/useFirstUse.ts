import { computed, shallowRef, toValue, watch, type ComputedRef, type MaybeRefOrGetter } from "vue";

export type FirstUseState = {
    isLoading: boolean
    isError: boolean
    /** Nothing in the list as it stands (after any search or filter). */
    isEmpty: boolean
    /** A search or a filter is narrowing the list right now. */
    isNarrowed: boolean
};

/**
 * Whether a list is in its first-use state: loaded, not failed, empty, and
 * with nothing narrowing it — the list has never had anything in it, rather
 * than "nothing matches".
 *
 * In that state the list's own controls go: a search box, status chips at 0
 * and "Flere filtre" around nothing only say "there is nothing here" a second
 * time, and a create button in the header competes with the empty state's one
 * invitation. Once the reader has searched or filtered, the controls stay for
 * the rest of the visit. On a server-searched list, clearing the search leaves
 * the last (empty) page on screen while the unfiltered one loads, and without
 * the latch that moment would read as first use and pull the search box out
 * from under the cursor.
 */
export function useFirstUse (state: MaybeRefOrGetter<FirstUseState>): ComputedRef<boolean> {
    const narrowedOnce = shallowRef(false);

    // Sync, so a search typed and cleared within one tick still latches.
    watch(() => toValue(state).isNarrowed, narrowed => {
        if (narrowed) narrowedOnce.value = true;
    }, { immediate: true, flush: "sync" });

    return computed(() => {
        const { isLoading, isError, isEmpty, isNarrowed } = toValue(state);
        return !isLoading && !isError && isEmpty && !isNarrowed && !narrowedOnce.value;
    });
}
