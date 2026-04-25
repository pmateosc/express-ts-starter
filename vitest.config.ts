import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: false,
    environment: "node",
    include: ["test/**/*.test.ts"],
    setupFiles: ["test/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      exclude: [
        "**/*.test.ts",
        "test/**",
        "server/app/routes/**",
        "server/index.ts",
        "vitest.config.ts",
        "eslint.config.mjs",
        "dist/**",
      ],
    },
  },
});
