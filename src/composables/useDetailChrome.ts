import { computed, onActivated, onBeforeUnmount, onDeactivated, onMounted, ref, watch, type Ref } from "vue";

/**
 * How many action bars hold the phone's footer right now. A counter rather than
 * a flag, so a transition that briefly mounts the next page before unmounting
 * the last cannot leave the value wrong.
 */
const activeClaims = ref(0);

/**
 * The phone's footer rule: every page has exactly ONE footer — the page's own
 * action bar, or the app's tab dock. A page with a parent (a record, or a flow
 * reached from one) that has actions shows them in MobileActionBar, and the
 * dock steps aside; every other page shows the dock.
 *
 * MobileActionBar calls `claim()` while it is mounted (so DetailPageLayout and
 * PageLayout claim exactly while their `#mobile-actions` bar is rendered, and
 * a detail page with no actions falls back to the dock rather than to nothing).
 * The app shell reads `isDetailPage` and hides its tab dock while it is true.
 *
 * The name is historical — it once meant "a detail page is mounted"; it now
 * means "an action bar has taken the footer".
 */
export function useDetailChrome () {
    return {
        /** An action bar holds the footer: hide the dock. */
        isDetailPage: computed(() => activeClaims.value > 0),
        /**
         * Hold the footer for the calling component's lifetime — or, given
         * `active`, only while it is true. Idempotent per component, and
         * released while a <KeepAlive>'d component is deactivated, so a cached
         * page can never keep the dock hidden on the page that replaced it.
         */
        claim (active?: Readonly<Ref<boolean>>) {
            let held = false;
            let alive = false;
            const sync = () => {
                const want = alive && (active ? active.value : true);
                if (want && !held) {
                    activeClaims.value += 1;
                    held = true;
                } else if (!want && held) {
                    activeClaims.value = Math.max(0, activeClaims.value - 1);
                    held = false;
                }
            };
            const live = () => { alive = true; sync(); };
            const dead = () => { alive = false; sync(); };
            onMounted(live);
            onActivated(live);
            onDeactivated(dead);
            onBeforeUnmount(dead);
            if (active) watch(active, sync);
        }
    };
}
