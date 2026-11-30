import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" works for any GitHub Pages repo name, Netlify, or Vercel.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
