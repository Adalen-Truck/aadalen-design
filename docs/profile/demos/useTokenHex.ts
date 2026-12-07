import { onMounted, ref } from "vue";

/**
 * The hex of each `--color-<name>` as the browser resolves it, read once the
 * page is mounted. theme.css writes most tokens in OKLCH; a 1-pixel canvas
 * turns the computed colour into sRGB, so the value shown under a swatch is
 * the one the page paints and cannot drift from theme.css.
 */
export function useTokenHex (names: () => readonly string[]) {
    const hex = ref<Record<string, string>>({});
    onMounted(() => {
        const canvas = document.createElement("canvas");
        canvas.width = 1;
        canvas.height = 1;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return;
        const probe = document.createElement("span");
        document.body.append(probe);
        const found: Record<string, string> = {};
        for (const name of names()) {
            probe.style.color = `var(--color-${name})`;
            context.clearRect(0, 0, 1, 1);
            context.fillStyle = getComputedStyle(probe).color;
            context.fillRect(0, 0, 1, 1);
            const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data;
            found[name] = `#${[r, g, b].map(c => c.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
        }
        probe.remove();
        hex.value = found;
    });
    return hex;
}
