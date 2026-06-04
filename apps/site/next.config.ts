import type { NextConfig } from "next";
import path from "node:path";

// Monorepo root (two levels up from apps/site). Pin Turbopack + output file
// tracing to the workspace root so module resolution spans Bun's hoisted
// node_modules and Next doesn't infer the wrong root from sibling lockfiles.
const monorepoRoot = path.join(import.meta.dirname, "..", "..");

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: monorepoRoot,
  },
  outputFileTracingRoot: monorepoRoot,
};

export default nextConfig;
