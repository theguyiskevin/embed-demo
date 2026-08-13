import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "public/embeds",
    emptyOutDir: true,
    lib: {
      entry: "embed/shared-ui.tsx",
      formats: ["iife"],
      name: "AcmeSharedUI",
      fileName: () => "shared-ui.js",
    },
    rollupOptions: {
      external: [],
    },
  },
  define: {
    "process.env.NODE_ENV": '"production"',
  },
});
