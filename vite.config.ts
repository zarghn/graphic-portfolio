import { defineConfig } from "vite";
import path from "node:path";

// Lightweight Vite dev server for iterating on the standalone Keymode & arcade prototypes
export default defineConfig({
  root: path.resolve(__dirname, "public/games/keymode"),
  publicDir: path.resolve(__dirname, "public"),
  server: {
    port: 5174,
    open: "/dark.html",
  },
  build: {
    outDir: path.resolve(__dirname, "dist-prototypes"),
    emptyOutDir: true,
  },
});
