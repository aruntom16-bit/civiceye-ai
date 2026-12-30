
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    host: "0.0.0.0",
    port: 5173,

    proxy: {
      "/api": {
        target: "https://whiny-glucose-doorstop.ngrok-free.dev",
        changeOrigin: true,
        secure: true,
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      },

      "/media": {
        target: "https://whiny-glucose-doorstop.ngrok-free.dev",
        changeOrigin: true,
        secure: true,
      },

      "/health": {
        target: "https://whiny-glucose-doorstop.ngrok-free.dev",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
