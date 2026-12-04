import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        include: ["test/**/*.spec.ts"],
        clearMocks: true,
        restoreMocks: true,
        coverage: {
            provider: "v8",
            // The pure logic the components lean on. The components themselves
            // are exercised by the apps' DOM and browser suites.
            include: ["src/**/*.ts", "scripts/**/*.mjs"],
            exclude: ["src/index.ts", "src/**/*.d.ts", "src/types/**"]
        }
    }
});
