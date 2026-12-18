import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Testes unitários (Vitest). Só lógica pura por enquanto, sem DOM: ambiente "node"
export default defineConfig({
  resolve: {
    // Mesmo alias do tsconfig.json: "@/lib/x" -> "src/lib/x"
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
