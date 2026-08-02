import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: {
    alias: [{ find: "@", replacement: "/src" }],
    // design-system-eduno is consumed via pnpm link during local development,
    // which would otherwise pull in its own React copy.
    dedupe: ["react", "react-dom"],
  },
  define: {
    "process.env": process.env,
  },
});
