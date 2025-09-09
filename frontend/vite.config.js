import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 9000,
    open: true,
  },
  define: {
    __APP_VERSION__: JSON.stringify("1.0.0"),
  },
  build: {
    outDir: "dist",
  },
});
