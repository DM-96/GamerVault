// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // 1. Importiamo il plugin di Tailwind

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. Aggiungiamo il plugin alla lista
  ],
});
