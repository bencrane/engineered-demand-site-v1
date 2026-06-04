import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@engineered-demand/shared": path.resolve(
        import.meta.dirname,
        "../../packages/shared/src/index.ts",
      ),
    },
  },
  server: {
    port: 5173,
    host: true,
    fs: {
      // Monorepo: Bun hoists deps to the repo-root node_modules. Let Vite
      // serve from the workspace root, else its default allowlist is scoped
      // to this app and blocks hoisted deps + the shared workspace package.
      allow: [path.resolve(import.meta.dirname, "../..")],
    },
  },
});
