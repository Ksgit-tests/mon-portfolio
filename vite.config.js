import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // ← on importe Tailwind

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // ← on l'ajoute comme plugin
  ],
});
