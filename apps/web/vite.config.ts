import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    proxy: {
      "/socket.io": { target: "http://localhost:3001", ws: true },
      "/health": "http://localhost:3001",
    },
  },
});
