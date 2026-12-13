import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    minify: "terser",
    terserOptions: {
      compress: { drop_console: true },
    },
    rollupOptions: {
      output: {
        // Three.js / R3F are only reached through lazy imports (hero scene, globe),
        // so Rollup keeps them out of the initial bundle. Don't force them into a
        // manual chunk, or the entry ends up preloading them.
        manualChunks: {
          animation: ["framer-motion", "gsap", "lenis"],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: ["three", "@react-three/fiber", "gsap"],
  },
});
