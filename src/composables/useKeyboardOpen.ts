import { onBeforeUnmount, onMounted, ref, type Ref } from "vue";

// A visualViewport at least this much shorter than the layout viewport means an
// on-screen keyboard is showing (browser chrome changes are far smaller).
const KEYBOARD_MIN_HEIGHT_PX = 150;

/**
 * True while the on-screen keyboard is (very likely) open, derived from the
 * visualViewport shrinking relative to the layout viewport. Used to hide fixed
 * bottom chrome (tab bar, action bars) so it doesn't float above the keyboard —
 * works in mobile browsers, PWA, and the Capacitor WebView alike.
 */
export function useKeyboardOpen (): Ref<boolean> {
    const keyboardOpen = ref(false);

    function update (): void {
        const vv = window.visualViewport;
        if (!vv) {
            return;
        }
        keyboardOpen.value = window.innerHeight - vv.height > KEYBOARD_MIN_HEIGHT_PX;
    }

    onMounted(() => {
        window.visualViewport?.addEventListener("resize", update);
        update();
    });

    onBeforeUnmount(() => {
        window.visualViewport?.removeEventListener("resize", update);
    });

    return keyboardOpen;
}
