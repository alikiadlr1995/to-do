import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["fonts/**/*"],
      manifest: {
        name: "Todo App",
        short_name: "Todo",
        description: "A beautiful Todo App",
        theme_color: "#6C63FF",
        background_color: "#0F0F1A",
        display: "standalone",
        orientation: "portrait",
        icons: [
          {
            src: "icons/logo192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/logo512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
