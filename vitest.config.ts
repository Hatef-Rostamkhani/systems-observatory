import { fileURLToPath } from "node:url";
import type { ViteUserConfig } from "vitest/config";

export default {
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    passWithNoTests: false,
    reporters: ["default"],
  },
} satisfies ViteUserConfig;
