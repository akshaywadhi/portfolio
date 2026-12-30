import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  // Relative asset paths, so the same build works at the domain root and inside the showcase.
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // The showcase is inlined into one HTML file, so it stays a single chunk.
        manualChunks: mode === "showcase" ? undefined : { vendor: ["react", "react-dom"] },
      },
    },
    cssMinify: true,
    sourcemap: false,
  },
}));
