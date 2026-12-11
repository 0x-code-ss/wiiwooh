import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const certDir = fileURLToPath(new URL("../../certs/", import.meta.url));
const key = certDir + "dev-key.pem";
const cert = certDir + "dev.pem";
const hasCert = fs.existsSync(key) && fs.existsSync(cert);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    https: hasCert
      ? { key: fs.readFileSync(key), cert: fs.readFileSync(cert) }
      : undefined,
    proxy: {
      "/socket.io": { target: "http://localhost:3001", ws: true },
      "/health": "http://localhost:3001",
      "/api": "http://localhost:3001",
    },
  },
});
