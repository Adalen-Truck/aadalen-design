import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

export default defineConfig({
    // The component specs (test/components/*.spec.ts) mount .vue files.
    plugins: [vue()],
    test: {
        environment: "node",
        include: ["test/**/*.spec.ts"],
        clearMocks: true,
        restoreMocks: true,
        coverage: {
            provider: "v8",
            // The pure logic the components lean on, and the components the
            // specs in test/components mount. The rest of the components are
            // exercised by the apps' DOM and browser suites.
            include: ["src/**/*.ts", "src/**/*.vue", "scripts/**/*.mjs"],
            exclude: ["src/index.ts", "src/**/*.d.ts", "src/types/**"]
        }
    }
});
