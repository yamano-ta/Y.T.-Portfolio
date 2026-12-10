import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  envDir: "./",
  server: {
    watch: {
      usePolling: true,
    },
  },
  build: {
    sourcemap: true,
  },
});
