import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",
  publicDir: "public",
  plugins: [react()],
  build: {
    outDir: "dist",
    assetsDir: "chunks",
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) return "vendor-react";
          if (id.includes("node_modules/three")) return "vendor-three";
          if (id.includes("src/ui/exhibitions/uiux")) return "exhibition-uiux";
          if (id.includes("src/ui/exhibitions/campaigns")) return "exhibition-campaigns";
          if (id.includes("src/ui/exhibitions/paint")) return "exhibition-paint";
          if (id.includes("src/ui/exhibitions/photography")) return "exhibition-photography";
        },
      },
    },
  },
  server: {
    port: 8787,
    open: false,
  },
  preview: {
    port: 8787,
  },
});
