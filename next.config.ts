import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Secrets (e.g. OPENROUTER_API_KEY) live in the workspace-root .env, one level above this app.
// Load them for the server without copying the file in. Variables that are already set win.
// The config file is not bundled, so the secret never ends up in build output or the browser.
const workspaceEnv = path.resolve(process.cwd(), "..", ".env");
if (fs.existsSync(workspaceEnv)) process.loadEnvFile(workspaceEnv);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Hide the floating dev-mode badge so local previews look like production.
  devIndicators: false,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
